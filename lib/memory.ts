import type { GiftIntent, GiftPlan, RelationshipMemory } from "./types";
import { createId } from "./store";

export function createRelationshipMemory(intent: GiftIntent, selectedPlan: GiftPlan): RelationshipMemory {
  const occasion = intent.occasion || "下一次重要时刻";
  return {
    id: createId("mem"),
    recipientLabel: `${intent.relationship || "收礼人"} · ${occasion}`,
    relationship: intent.relationship,
    context: intent.context,
    selectedPlanId: selectedPlan.id,
    productIds: selectedPlan.productIds,
    createdAt: new Date().toISOString(),
    nextReminder: `${occasion}后 4 周提醒：可以补一张问候卡，或推荐一个轻量的新家小物。`,
    nextSuggestion: `下次推荐时避开这次已送的 ${selectedPlan.productIds.length} 件商品，继续沿用这些偏好信号：${intent.preferences || "温暖、实用、有个人感"}。`
  };
}
