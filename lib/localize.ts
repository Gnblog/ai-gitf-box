import { fallbackPlans } from "./planner";
import type { GiftIntent, GiftPlan, GiftRecord, GiftSession, RelationshipMemory } from "./types";

const legacyNames = new Set(["Cozy First Night Box", "Handmade Home Nest", "Gentle Reset Kit"]);

export function localizeSession(session: GiftSession): GiftSession {
  const intent = localizeIntent(session.intent);
  const shouldRegenerate = session.plans.some(isLegacyPlan);

  return {
    ...session,
    intent,
    memoryUsed: session.memoryUsed || 0,
    plans: shouldRegenerate ? fallbackPlans(intent) : session.plans.map(localizePlan)
  };
}

export function localizeGift(gift: GiftRecord): GiftRecord {
  const intent = localizeIntent(gift.intent);
  const plan = isLegacyPlan(gift.selectedPlan) ? pickMatchingPlan(intent, gift.selectedPlan) : localizePlan(gift.selectedPlan);

  return {
    ...gift,
    intent,
    selectedPlan: plan
  };
}

export function localizeMemory(memory: RelationshipMemory): RelationshipMemory {
  return {
    ...memory,
    recipientLabel: memory.recipientLabel
      .replace("25-year-old friend from new home", "25 岁的朋友 · 搬新家")
      .replace("Recipient", "收礼人"),
    relationship: memory.relationship.replace("25-year-old friend", "25 岁的朋友"),
    context: memory.context.replace(
      "She recently moved into a new apartment and likes cute, warm, handmade-feeling objects. I want something easy to choose but personal.",
      "她最近刚搬进新家，喜欢可爱、温暖、有手工感的东西。我希望礼物不用挑很久，但看起来足够用心。"
    ),
    nextReminder: /Check in|after new home/.test(memory.nextReminder) ? "搬新家后 4 周提醒：可以补一张问候卡，或推荐一个轻量的新家小物。" : memory.nextReminder,
    nextSuggestion: /Avoid repeating|warm/.test(memory.nextSuggestion)
      ? `下次推荐时避开这次已送的 ${memory.productIds.length} 件商品，继续沿用这些偏好信号：可爱、温暖、有手工感。`
      : memory.nextSuggestion
  };
}

function pickMatchingPlan(intent: GiftIntent, selectedPlan: GiftPlan) {
  const localizedPlans = fallbackPlans(intent);
  const index = ["cozy-first-night-box", "handmade-home-nest", "gentle-reset-kit"].indexOf(selectedPlan.id);
  return localizedPlans[index >= 0 ? index : 0] || localizedPlans[0];
}

function localizeIntent(intent: GiftIntent): GiftIntent {
  return {
    ...intent,
    relationship: intent.relationship.replace("25-year-old friend", "25 岁的朋友"),
    occasion: intent.occasion.replace("new home", "搬新家"),
    preferences: intent.preferences.replace("cute, warm, handmade feeling", "可爱、温暖、有手工感"),
    context: intent.context.replace(
      "She recently moved into a new apartment and likes cute, warm, handmade-feeling objects. I want something easy to choose but personal.",
      "她最近刚搬进新家，喜欢可爱、温暖、有手工感的东西。我希望礼物不用挑很久，但看起来足够用心。"
    )
  };
}

function localizePlan(plan: GiftPlan): GiftPlan {
  return {
    ...plan,
    name: plan.name
      .replace("Cozy First Night Box", "新家第一晚暖心盒")
      .replace("Handmade Home Nest", "手作感小窝礼盒")
      .replace("Gentle Reset Kit", "温柔放松补给盒")
  };
}

function isLegacyPlan(plan: GiftPlan) {
  return legacyNames.has(plan.name) || plan.reason.startsWith("Built for ") || plan.packagingStyle.startsWith("Kraft mailer") || plan.blessing.startsWith("Wishing you");
}
