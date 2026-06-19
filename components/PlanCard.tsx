import Image from "next/image";
import { Sparkles } from "lucide-react";
import { usd } from "@/lib/format";
import { productsFromIds, productTotals } from "@/lib/product-utils";
import type { GiftPlan } from "@/lib/types";
import { SelectPlanButton } from "./SelectPlanButton";

type Props = {
  plan: GiftPlan;
  sessionId: string;
  budgetUsd: number;
};

export function PlanCard({ plan, sessionId, budgetUsd }: Props) {
  const planProducts = productsFromIds(plan.productIds);
  const totals = productTotals(plan.productIds);
  const budgetDelta = Math.round((totals.suggestedTotal - budgetUsd) * 100) / 100;

  return (
    <article className="grid overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
      <div className="grid grid-cols-3">
        {planProducts.slice(0, 3).map((product) => (
          <div className="relative aspect-[4/3]" key={product.id}>
            <Image src={product.imageUrl} alt={product.name} fill sizes="(max-width: 768px) 33vw, 180px" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-marigold/15 px-2.5 py-1 text-xs font-semibold text-ink">
              <Sparkles size={13} aria-hidden="true" />
              结构化 AI 方案
            </p>
            <h2 className="text-xl font-bold text-ink">{plan.name}</h2>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-coral">{usd(totals.suggestedTotal)}</p>
            <p className="text-xs text-ink/55">商品售价合计</p>
            <p className="text-xs text-ink/55">预估成本 {usd(totals.costTotal)}</p>
          </div>
        </div>

        <div className={`rounded-md px-3 py-2 text-xs font-semibold ${budgetDelta > 0 ? "bg-red-50 text-red-700" : "bg-moss/8 text-moss"}`}>
          {budgetDelta > 0 ? `超出预算 ${usd(budgetDelta)}，需要确认是否接受。` : `低于预算 ${usd(Math.abs(budgetDelta))}，可用于包装、运费或毛利。`}
        </div>

        <p className="text-sm leading-6 text-ink/72">{plan.reason}</p>

        <div className="grid gap-2">
          <h3 className="text-sm font-bold text-ink">商品组合（来自商品库，按真实建议售价合计）</h3>
          <div className="grid gap-2">
            {planProducts.map((product) => (
              <div className="flex items-center justify-between gap-3 rounded-md border border-ink/10 bg-mist px-3 py-2 text-sm" key={product.id}>
                <span className="font-medium text-ink">{product.name}</span>
                <span className="shrink-0 text-ink/55">{usd(product.suggestedPriceUsd)}</span>
              </div>
            ))}
          </div>
          <div className="rounded-md border border-ink/10 px-3 py-2 text-sm font-bold text-ink">
            合计：{usd(totals.suggestedTotal)} · 预算：{usd(budgetUsd)}
          </div>
        </div>

        <div className="grid gap-3 rounded-md bg-moss/8 p-3 text-sm text-ink/75">
          <p>
            <span className="font-bold text-ink">包装风格：</span> {plan.packagingStyle}
          </p>
          <p>
            <span className="font-bold text-ink">祝福语：</span> {plan.blessing}
          </p>
        </div>

        <SelectPlanButton sessionId={sessionId} planId={plan.id} />
      </div>
    </article>
  );
}
