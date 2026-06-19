import { NextResponse } from "next/server";
import { updateGiftOrderStatus } from "@/lib/store";
import type { GiftRecord } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    giftId?: string;
    event?: "checkout_paid" | "order_fulfilled";
  };

  if (!body.giftId || !body.event) {
    return NextResponse.json({ error: "缺少 giftId 或 event" }, { status: 400 });
  }

  const status: NonNullable<GiftRecord["orderStatus"]> = body.event === "order_fulfilled" ? "fulfilled" : "paid";
  const gift = await updateGiftOrderStatus(body.giftId, status);

  if (!gift) {
    return NextResponse.json({ error: "没有找到礼物记录" }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    event: body.event,
    orderStatus: gift.orderStatus,
    gift
  });
}
