"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { RecipientPreferences } from "@/lib/types";

type Props = {
  giftId: string;
  preferences?: RecipientPreferences;
};

export function RecipientPreferenceForm({ giftId, preferences }: Props) {
  const router = useRouter();
  const [favoriteStyles, setFavoriteStyles] = useState(preferences?.favoriteStyles || "");
  const [dislikes, setDislikes] = useState(preferences?.dislikes || "");
  const [deliveryNote, setDeliveryNote] = useState(preferences?.deliveryNote || "");
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function save() {
    setIsSaving(true);
    setStatus("");

    try {
      const response = await fetch("/api/recipient-preferences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          giftId,
          favoriteStyles,
          dislikes,
          deliveryNote
        })
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      setStatus("已授权并保存偏好，下次推荐会参考这些信息。");
      router.refresh();
    } catch {
      setStatus("保存失败，请稍后再试。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="grid gap-3 rounded-md bg-mist p-4">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-ink">
        <ShieldCheck size={17} aria-hidden="true" />
        授权补充偏好
      </p>
      <input className="field-input" value={favoriteStyles} onChange={(event) => setFavoriteStyles(event.target.value)} placeholder="喜欢的风格，例如：奶油色、实用、香氛、不要太甜" />
      <input className="field-input" value={dislikes} onChange={(event) => setDislikes(event.target.value)} placeholder="不喜欢或避免，例如：太浓的香味、食物类、粉色" />
      <input className="field-input" value={deliveryNote} onChange={(event) => setDeliveryNote(event.target.value)} placeholder="收货备注或偏好，例如：周末收货、放门口" />
      <button className="min-h-10 rounded-md bg-ink px-3 py-2 text-sm font-bold text-white hover:bg-moss disabled:opacity-60" type="button" onClick={save} disabled={isSaving}>
        {isSaving ? "正在保存..." : "保存授权偏好"}
      </button>
      {status ? <p className="text-xs text-ink/60">{status}</p> : <p className="text-xs text-ink/50">这是模拟授权系统：正式版本会绑定收礼人身份和授权范围。</p>}
    </section>
  );
}
