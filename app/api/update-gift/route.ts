import { NextResponse } from "next/server";
import { updateGiftPlanText } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    giftId?: string;
    blessing?: string;
    packagingStyle?: string;
  };

  if (!body.giftId || !body.blessing || !body.packagingStyle) {
    return NextResponse.json({ error: "缺少 giftId、祝福语或包装备注" }, { status: 400 });
  }

  const gift = await updateGiftPlanText(body.giftId, body.blessing.trim().slice(0, 300), body.packagingStyle.trim().slice(0, 300));
  if (!gift) {
    return NextResponse.json({ error: "没有找到礼物记录" }, { status: 404 });
  }

  return NextResponse.json({ gift });
}
