import { NextResponse } from "next/server";
import { generateGiftPlans } from "@/lib/planner";
import { findRelevantMemories, getSession, updateSessionPlans } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json()) as { sessionId?: string };

  if (!body.sessionId) {
    return NextResponse.json({ error: "缺少 sessionId" }, { status: 400 });
  }

  const session = await getSession(body.sessionId);
  if (!session) {
    return NextResponse.json({ error: "没有找到这次礼盒生成记录" }, { status: 404 });
  }

  const memories = await findRelevantMemories(session.intent);
  const result = await generateGiftPlans(session.intent, memories);
  const updatedSession = await updateSessionPlans(session.id, result.plans, result.source, memories.length, result.fallbackReason);

  return NextResponse.json({
    sessionId: session.id,
    source: result.source,
    memoryUsed: memories.length,
    fallbackReason: result.fallbackReason,
    plans: updatedSession?.plans || result.plans
  });
}
