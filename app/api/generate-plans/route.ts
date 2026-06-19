import { NextResponse } from "next/server";
import { generateGiftPlans } from "@/lib/planner";
import { createId, findRelevantMemories, saveSession } from "@/lib/store";
import type { GiftIntent, GiftSession } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<GiftIntent>;
  const intent = normalizeIntent(body);

  if (!intent.relationship || !intent.occasion || !intent.context) {
    return NextResponse.json({ error: "请填写收礼人关系、送礼场景和需求描述" }, { status: 400 });
  }

  const memories = await findRelevantMemories(intent);
  const result = await generateGiftPlans(intent, memories);
  const session: GiftSession = {
    id: createId("session"),
    intent,
    plans: result.plans,
    createdAt: new Date().toISOString(),
    source: result.source,
    memoryUsed: memories.length,
    fallbackReason: result.fallbackReason
  };

  await saveSession(session);

  return NextResponse.json({
    sessionId: session.id,
    source: session.source,
    memoryUsed: memories.length,
    fallbackReason: session.fallbackReason,
    plans: session.plans
  });
}

function normalizeIntent(body: Partial<GiftIntent>): GiftIntent {
  return {
    senderName: clean(body.senderName) || "一位用心的朋友",
    relationship: clean(body.relationship),
    occasion: clean(body.occasion),
    preferences: clean(body.preferences),
    budgetUsd: clampBudget(body.budgetUsd),
    context: clean(body.context)
  };
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 900) : "";
}

function clampBudget(value: unknown) {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) {
    return 49;
  }
  return Math.min(Math.max(Math.round(number), 20), 500);
}
