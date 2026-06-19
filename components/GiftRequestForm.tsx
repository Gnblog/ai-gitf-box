"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Sparkles } from "lucide-react";

export function GiftRequestForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      senderName: String(formData.get("senderName") || ""),
      relationship: String(formData.get("relationship") || ""),
      occasion: String(formData.get("occasion") || ""),
      preferences: String(formData.get("preferences") || ""),
      budgetUsd: Number(formData.get("budgetUsd") || 49),
      context: String(formData.get("context") || "")
    };

    try {
      const response = await fetch("/api/generate-plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("无法生成礼盒方案。");
      }

      const data = (await response.json()) as { sessionId: string };
      router.push(`/plans/${data.sessionId}`);
    } catch {
      setError("礼盒方案生成失败，请检查必填信息后再试一次。");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-lg border border-ink/10 bg-white/82 p-4 shadow-soft backdrop-blur sm:p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="field-label">送礼人姓名</span>
          <input className="field-input" name="senderName" defaultValue="Mia" placeholder="你的名字" />
        </label>
        <label className="grid gap-2">
          <span className="field-label">收礼人关系</span>
          <input className="field-input" name="relationship" defaultValue="25 岁的朋友" placeholder="朋友、姐姐、客户..." required />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="field-label">送礼场景</span>
          <input className="field-input" name="occasion" defaultValue="搬新家" placeholder="生日、乔迁、感谢..." required />
        </label>
        <label className="grid gap-2">
          <span className="field-label">预算（美元）</span>
          <input className="field-input" name="budgetUsd" type="number" min="20" max="500" defaultValue="49" required />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="field-label">喜好描述</span>
        <input className="field-input" name="preferences" defaultValue="可爱、温暖、有手工感" placeholder="可爱、手作感、高级、实用..." />
      </label>

      <label className="grid gap-2">
        <span className="field-label">自由文本需求</span>
        <textarea
          className="field-input min-h-32 resize-y"
          name="context"
          defaultValue="她最近刚搬进新家，喜欢可爱、温暖、有手工感的东西。我希望礼物不用挑很久，但看起来足够用心。"
          placeholder="描述收礼人是谁、发生了什么、你希望礼物给人什么感觉。"
          required
        />
      </label>

      {error ? <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Sparkles size={18} aria-hidden="true" />
        {isLoading ? "正在生成结构化礼盒方案..." : "生成 3 个礼盒方案"}
      </button>
    </form>
  );
}
