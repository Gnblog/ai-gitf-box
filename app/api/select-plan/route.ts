import { NextResponse } from "next/server";
import { createRelationshipMemory } from "@/lib/memory";
import { createId, getSession, saveGift } from "@/lib/store";
import type { GiftRecord } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { sessionId?: string; planId?: string };

  if (!body.sessionId || !body.planId) {
    return NextResponse.json({ error: "缺少 sessionId 或 planId" }, { status: 400 });
  }

  const session = await getSession(body.sessionId);
  if (!session) {
    return NextResponse.json({ error: "没有找到这次礼盒生成记录" }, { status: 404 });
  }

  const selectedPlan = session.plans.find((plan) => plan.id === body.planId);
  if (!selectedPlan) {
    return NextResponse.json({ error: "没有找到选中的礼盒方案" }, { status: 404 });
  }

  const giftId = createId("gift");
  const checkoutUrl = `/checkout/mock?giftId=${encodeURIComponent(giftId)}`;
  const giftLink = `/gift/${encodeURIComponent(giftId)}`;
  const memory = createRelationshipMemory(session.intent, selectedPlan);

  const gift: GiftRecord = {
    id: giftId,
    sessionId: session.id,
    senderName: session.intent.senderName,
    intent: session.intent,
    selectedPlan,
    checkoutUrl,
    giftLink,
    createdAt: new Date().toISOString(),
    orderStatus: "checkout_created"
  };

  await saveGift(gift, memory);

  return NextResponse.json({
    giftId,
    checkoutUrl,
    giftLink,
    memory
  });
}
