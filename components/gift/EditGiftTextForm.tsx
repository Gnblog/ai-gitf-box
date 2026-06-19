"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil } from "lucide-react";

type Props = {
  giftId: string;
  blessing: string;
  packagingStyle: string;
};

export function EditGiftTextForm({ giftId, blessing, packagingStyle }: Props) {
  const router = useRouter();
  const [nextBlessing, setNextBlessing] = useState(blessing);
  const [nextPackagingStyle, setNextPackagingStyle] = useState(packagingStyle);
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function save() {
    setIsSaving(true);
    setStatus("");

    try {
      const response = await fetch("/api/update-gift", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          giftId,
          blessing: nextBlessing,
          packagingStyle: nextPackagingStyle
        })
      });

      if (!response.ok) {
        throw new Error("save failed");
      }

      setStatus("已保存，Gift Link 会同步展示最新内容。");
      router.refresh();
    } catch {
      setStatus("保存失败，请稍后再试。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="grid gap-3 rounded-md border border-ink/10 bg-white p-4">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-ink">
        <Pencil size={17} aria-hidden="true" />
        编辑祝福语和包装备注
      </p>
      <label className="grid gap-1">
        <span className="text-xs font-semibold text-ink/60">祝福语</span>
        <textarea className="field-input min-h-20" value={nextBlessing} onChange={(event) => setNextBlessing(event.target.value)} />
      </label>
      <label className="grid gap-1">
        <span className="text-xs font-semibold text-ink/60">包装备注</span>
        <textarea className="field-input min-h-20" value={nextPackagingStyle} onChange={(event) => setNextPackagingStyle(event.target.value)} />
      </label>
      <button className="min-h-10 rounded-md bg-ink px-3 py-2 text-sm font-bold text-white hover:bg-moss disabled:opacity-60" type="button" onClick={save} disabled={isSaving}>
        {isSaving ? "正在保存..." : "保存修改"}
      </button>
      {status ? <p className="text-xs text-ink/60">{status}</p> : null}
    </section>
  );
}
