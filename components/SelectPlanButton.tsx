"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, Gift } from "lucide-react";
import type { SelectPlanResponse } from "@/lib/types";

type Props = {
  sessionId: string;
  planId: string;
};

export function SelectPlanButton({ sessionId, planId }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SelectPlanResponse | null>(null);
  const [error, setError] = useState("");

  async function selectPlan() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/select-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ sessionId, planId })
      });

      if (!response.ok) {
        throw new Error("无法选择方案。");
      }

      setResult((await response.json()) as SelectPlanResponse);
    } catch {
      setError("选择失败，请刷新后再试一次。");
    } finally {
      setIsLoading(false);
    }
  }

  if (result) {
    return (
      <div className="grid gap-3 rounded-md border border-moss/20 bg-moss/8 p-3">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-moss">
          <Check size={17} aria-hidden="true" />
          已选择该方案，下单链接和 Gift Link 已生成。
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white hover:bg-moss" href={result.checkoutUrl}>
            <CreditCard size={17} aria-hidden="true" />
            进入下单
          </Link>
          <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold text-ink hover:bg-mist" href={result.giftLink}>
            <Gift size={17} aria-hidden="true" />
            打开 Gift Link
          </Link>
        </div>
        <p className="text-xs leading-5 text-ink/60">{result.memory.nextSuggestion}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      <button
        type="button"
        onClick={selectPlan}
        disabled={isLoading}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-coral px-4 py-2.5 text-sm font-bold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CreditCard size={18} aria-hidden="true" />
        {isLoading ? "正在准备下单链路..." : "选择这个礼盒"}
      </button>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
