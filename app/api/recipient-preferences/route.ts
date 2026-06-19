import { NextResponse } from "next/server";
import { updateGiftRecipientPreferences } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    giftId?: string;
    favoriteStyles?: string;
    dislikes?: string;
    deliveryNote?: string;
  };

  if (!body.giftId) {
    return NextResponse.json({ error: "缺少 giftId" }, { status: 400 });
  }

  const gift = await updateGiftRecipientPreferences(body.giftId, {
    favoriteStyles: clean(body.favoriteStyles),
    dislikes: clean(body.dislikes),
    deliveryNote: clean(body.deliveryNote)
  });

  if (!gift) {
    return NextResponse.json({ error: "没有找到礼物记录" }, { status: 404 });
  }

  return NextResponse.json({ gift });
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 240) : "";
}
