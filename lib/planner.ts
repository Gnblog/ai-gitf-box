import OpenAI from "openai";
import { products, productById } from "./catalog";
import type { GiftIntent, GiftPlan, MemoryContext, Product } from "./types";

type PlannerResult = {
  plans: GiftPlan[];
  source: "openai" | "fallback";
  fallbackReason?: string;
};

type OpenAiAttempt = {
  plans: GiftPlan[] | null;
  fallbackReason?: string;
};

const planThemes = [
  {
    name: "新家第一晚暖心盒",
    focus: ["舒适", "家居", "温暖", "香氛"],
    packaging: "牛皮纸礼盒搭配柔软棉纸、奶油色丝带和一张手写风乔迁小卡。"
  },
  {
    name: "手作感小窝礼盒",
    focus: ["手工感", "可爱", "装饰", "文具"],
    packaging: "天然棉布包裹，外加插画腰封和暖珊瑚色封口贴。"
  },
  {
    name: "温柔放松补给盒",
    focus: ["疗愈", "温暖", "平静", "食品"],
    packaging: "鼠尾草绿色纸盒，搭配环保拉菲草填充和一张安静温柔的祝福卡。"
  }
];

export async function generateGiftPlans(intent: GiftIntent, memories: MemoryContext[] = []): Promise<PlannerResult> {
  const openAiAttempt = await tryOpenAiPlans(intent, memories);

  if (openAiAttempt.plans) {
    return {
      plans: openAiAttempt.plans,
      source: "openai"
    };
  }

  return {
    plans: fallbackPlans(intent, memories),
    source: "fallback",
    fallbackReason: openAiAttempt.fallbackReason || "OpenAI 生成没有成功，已使用本地 fallback 规划器。"
  };
}

async function tryOpenAiPlans(intent: GiftIntent, memories: MemoryContext[]): Promise<OpenAiAttempt> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      plans: null,
      fallbackReason: "未读取到 OPENAI_API_KEY。请确认已配置 .env.local，并重启 dev server。"
    };
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL
    });

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "你是一个结构化礼盒方案生成器。只返回严格 JSON。绝对不能编造商品，只能使用商品库里的 product id。所有用户可见字段必须使用中文。你必须参考 relationship memory：避免重复送过的商品，并把历史偏好融入推荐理由。"
        },
        {
          role: "user",
          content: JSON.stringify({
            task:
              "生成正好 3 个有差异的中文礼盒方案。每个方案必须包含 3 到 5 个来自商品库的 productIds，priceUsd 必须等于所选商品 suggestedPriceUsd 的合计，estimatedCostUsd 必须等于所选商品 costUsd 的合计。总价要尽量不超过预算；如果商品组合超过预算，必须在 reason 中解释预算差额和为什么仍值得推荐。推荐理由、包装风格、祝福语和商品组合要一致。优先避开 relationshipMemory 中已经送过的 productIds；如果因为预算或匹配度必须重复，需要在 reason 中解释。",
            outputShape: {
              plans: [
                {
                  id: "short-kebab-id",
                  name: "礼盒名称",
                  reason: "为什么这个礼盒匹配收礼人和送礼场景",
                  productIds: ["catalog-product-id"],
                  packagingStyle: "具体包装风格",
                  blessing: "简短祝福语",
                  priceUsd: 49,
                  estimatedCostUsd: 24
                }
              ]
            },
            intent,
            relationshipMemory: memories.map((memory) => ({
              recipientLabel: memory.recipientLabel,
              relationship: memory.relationship,
              previousContext: memory.context,
              previousProductIds: memory.productIds,
              selectedPlanId: memory.selectedPlanId,
              nextSuggestion: memory.nextSuggestion,
              createdAt: memory.createdAt
            })),
            catalog: products.map(({ id, name, costUsd, suggestedPriceUsd, tags, occasions }) => ({
              id,
              name,
              costUsd,
              suggestedPriceUsd,
              tags,
              occasions
            }))
          })
        }
      ],
      temperature: 0.5
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return {
        plans: null,
        fallbackReason: "OpenAI 返回为空，已使用本地 fallback 规划器。"
      };
    }

    const parsed = JSON.parse(content) as { plans?: unknown };
    const plans = validatePlans(parsed.plans, intent);
    if (!plans) {
      return {
        plans: null,
        fallbackReason: "OpenAI 返回内容没有通过结构化校验，已使用本地 fallback 规划器。"
      };
    }
    return { plans };
  } catch (error) {
    const reason = formatOpenAiError(error);
    console.warn("[AI Gift Box] OpenAI plan generation failed:", reason);
    return {
      plans: null,
      fallbackReason: `OpenAI 调用失败：${reason}。已使用本地 fallback 规划器。`
    };
  }
}

export function validatePlans(value: unknown, intent: GiftIntent): GiftPlan[] | null {
  if (!Array.isArray(value) || value.length !== 3) {
    return null;
  }

  const normalized: GiftPlan[] = [];
  const seenPlanSignatures = new Set<string>();

  for (const rawPlan of value) {
    if (!rawPlan || typeof rawPlan !== "object") {
      return null;
    }

    const plan = rawPlan as Partial<GiftPlan>;
    const productIds = Array.isArray(plan.productIds)
      ? plan.productIds.filter((id): id is string => typeof id === "string" && productById.has(id))
      : [];

    const uniqueProductIds = [...new Set(productIds)];
    if (uniqueProductIds.length < 3 || uniqueProductIds.length > 5) {
      return null;
    }

    const signature = uniqueProductIds.slice().sort().join(",");
    if (seenPlanSignatures.has(signature)) {
      return null;
    }
    seenPlanSignatures.add(signature);

    const estimatedCostUsd = money(total(uniqueProductIds, "costUsd"));
    const suggestedTotal = total(uniqueProductIds, "suggestedPriceUsd");
    const priceUsd = money(suggestedTotal);

    normalized.push({
      id: sanitizeId(plan.id) || `plan-${normalized.length + 1}`,
      name: textOr(plan.name, planThemes[normalized.length]?.name || "定制礼盒"),
      reason: textOr(plan.reason, "这个组合从商品库中选择，匹配收礼人的关系、场景、喜好和预算。"),
      productIds: uniqueProductIds,
      packagingStyle: textOr(plan.packagingStyle, planThemes[normalized.length]?.packaging || "暖色纸质包装，搭配一张手写风祝福卡。"),
      blessing: textOr(plan.blessing, "愿这个小小礼盒，为你的新阶段添一点温暖。"),
      priceUsd,
      estimatedCostUsd
    });
  }

  return normalized;
}

export function fallbackPlans(intent: GiftIntent, memories: MemoryContext[] = []): GiftPlan[] {
  const context = `${intent.relationship} ${intent.occasion} ${intent.preferences} ${intent.context}`.toLowerCase();
  const budget = Math.max(20, intent.budgetUsd || 49);
  const plans: GiftPlan[] = [];
  const usedSignatures = new Set<string>();
  const memoryProductIds = new Set(memories.flatMap((memory) => memory.productIds));

  for (const theme of planThemes) {
    const ranked = products
      .map((product) => ({
        product,
        score: scoreProduct(product, theme.focus, context, memoryProductIds)
      }))
      .sort((a, b) => b.score - a.score || a.product.suggestedPriceUsd - b.product.suggestedPriceUsd)
      .map((entry) => entry.product);

    let selected = pickWithinBudget(ranked, budget);

    if (selected.length < 3) {
      selected = ranked.slice(0, 3);
    }

    let signature = selected
      .map((product) => product.id)
      .sort()
      .join(",");

    if (usedSignatures.has(signature)) {
      selected = rotateProducts(selected, ranked, plans.flatMap((plan) => plan.productIds));
      signature = selected
        .map((product) => product.id)
        .sort()
        .join(",");
    }

    usedSignatures.add(signature);

    const productIds = selected.map((product) => product.id);
    const estimatedCostUsd = money(total(productIds, "costUsd"));
    const suggestedTotal = total(productIds, "suggestedPriceUsd");
    const priceUsd = money(suggestedTotal);

    plans.push({
      id: sanitizeId(theme.name) || `plan-${plans.length + 1}`,
      name: theme.name,
      reason: buildReason(intent, selected, theme.focus, memories, priceUsd),
      productIds,
      packagingStyle: theme.packaging,
      blessing: buildBlessing(intent, theme.name),
      priceUsd,
      estimatedCostUsd
    });
  }

  return plans;
}

function scoreProduct(product: Product, focus: string[], context: string, memoryProductIds: Set<string>): number {
  let score = 0;
  const productWords = [...product.tags, ...product.occasions, product.name.toLowerCase()];

  for (const tag of product.tags) {
    if (focus.includes(tag)) score += 5;
    if (context.includes(tag.toLowerCase())) score += 4;
  }

  for (const occasion of product.occasions) {
    if (context.includes(occasion.toLowerCase())) score += 5;
  }

  for (const word of productWords) {
    if (context.includes(word.toLowerCase())) score += 2;
  }

  if (context.includes("搬") || context.includes("新家") || context.includes("new home") || context.includes("housewarming")) {
    if (product.occasions.includes("搬新家") || product.tags.includes("家居")) score += 5;
  }

  if (context.includes("可爱") || context.includes("cute")) {
    if (product.tags.includes("可爱")) score += 4;
  }

  if (context.includes("手工") || context.includes("手作") || context.includes("handmade")) {
    if (product.tags.includes("手工感")) score += 4;
  }

  if (context.includes("温暖") || context.includes("warm")) {
    if (product.tags.includes("温暖") || product.tags.includes("舒适")) score += 4;
  }

  if (memoryProductIds.has(product.id)) {
    score -= 100;
  }

  return score;
}

function pickWithinBudget(ranked: Product[], budget: number): Product[] {
  const selected: Product[] = [];
  const maxCatalogTotal = budget * 0.92;

  for (const product of ranked) {
    const nextTotal = selected.reduce((sum, item) => sum + item.suggestedPriceUsd, 0) + product.suggestedPriceUsd;
    if (selected.length < 5 && nextTotal <= maxCatalogTotal) {
      selected.push(product);
    }
    if (selected.length >= 4) {
      break;
    }
  }

  return selected.length >= 3 ? selected : ranked.slice(0, 3);
}

function rotateProducts(selected: Product[], ranked: Product[], previouslyUsedIds: string[]): Product[] {
  const next = [...selected];
  const replacement = ranked.find((product) => !next.some((item) => item.id === product.id) && !previouslyUsedIds.includes(product.id));
  if (replacement) {
    next[next.length - 1] = replacement;
  }
  return next;
}

function buildReason(intent: GiftIntent, selected: Product[], focus: string[], memories: MemoryContext[], priceUsd: number) {
  const itemNames = selected.map((product) => product.name).join("、");
  const style = focus.includes("手工感") ? "有手作温度、很个人化" : focus.includes("疗愈") ? "放松、安定、适合慢慢享受" : "温暖、实用、适合新家";
  const budgetDelta = Math.round((priceUsd - intent.budgetUsd) * 100) / 100;
  const budgetNote = budgetDelta > 0 ? `商品合计比预算高 ${budgetDelta} 美元，需要用户确认是否接受超预算。` : `商品合计低于预算 ${Math.abs(budgetDelta)} 美元，仍保留余量给包装和履约。`;
  const memoryNote =
    memories.length > 0
      ? `同时参考了 ${memories.length} 条关系记忆，尽量避开历史已送商品，并延续「${intent.preferences || "对方偏好"}」这些信号。`
      : "当前还没有可用的历史送礼记录，因此先基于本次 context 生成。";
  return `这是为「${intent.relationship || "收礼人"}」和「${intent.occasion || "这次送礼场景"}」组合的方案：${itemNames} 放在一起形成一个${style}的礼盒。${budgetNote}${memoryNote}用户不用自己筛货架，也能快速得到一个可解释、可购买的选择。`;
}

function buildBlessing(intent: GiftIntent, themeName: string) {
  const occasion = intent.occasion || "这个新阶段";
  if (themeName.includes("放松")) {
    return `送你一点温柔的空白时间，愿${occasion}里的每一天都更轻松。`;
  }
  if (themeName.includes("小窝")) {
    return "愿你的空间每天都更像自己，也愿这些小物带来一点点可爱的安定感。";
  }
  return "愿新家的每个角落，都慢慢长出舒服、明亮、被照顾的感觉。";
}

function total(productIds: string[], field: "costUsd" | "suggestedPriceUsd") {
  return productIds.reduce((sum, productId) => sum + (productById.get(productId)?.[field] || 0), 0);
}

function money(value: number) {
  return Math.round(value * 100) / 100;
}

function formatOpenAiError(error: unknown) {
  const details = error as { status?: unknown; code?: unknown; type?: unknown; message?: unknown };
  const parts = [
    typeof details.status === "number" ? `HTTP ${details.status}` : "",
    typeof details.code === "string" ? details.code : "",
    typeof details.type === "string" ? details.type : "",
    typeof details.message === "string" ? details.message : error instanceof Error ? error.message : ""
  ].filter(Boolean);

  return (parts.join(" · ") || "未知错误").slice(0, 240);
}

function textOr(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}

function sanitizeId(value: unknown) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}
