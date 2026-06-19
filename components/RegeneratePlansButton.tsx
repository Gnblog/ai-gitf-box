"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RefreshCw } from "lucide-react";

type Props = {
  sessionId: string;
};

export function RegeneratePlansButton({ sessionId }: Props) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function regenerate() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/regenerate-plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ sessionId })
      });

      if (!response.ok) {
        throw new Error("重新生成失败");
      }

      router.refresh();
    } catch {
      setError("重新生成失败，请稍后再试。");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-1">
      <button
        type="button"
        onClick={regenerate}
        disabled={isLoading}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-ink/15 bg-white px-3 py-2 text-sm font-bold text-ink hover:bg-mist disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw size={16} aria-hidden="true" />
        {isLoading ? "正在重新生成..." : "重新生成方案"}
      </button>
      {error ? <p className="text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
