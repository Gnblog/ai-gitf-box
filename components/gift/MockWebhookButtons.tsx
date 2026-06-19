"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Radio } from "lucide-react";
import { orderStatusLabel } from "@/lib/format";

type Props = {
  giftId: string;
  orderStatus?: string;
};

export function MockWebhookButtons({ giftId, orderStatus }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState<string | null>(null);

  async function send(event: "checkout_paid" | "order_fulfilled") {
    setIsLoading(event);
    setStatus("");

    try {
      const response = await fetch("/api/shopify-webhook/mock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ giftId, event })
      });

      if (!response.ok) {
        throw new Error("webhook failed");
      }

      setStatus(event === "checkout_paid" ? "已模拟 Shopify 支付成功 webhook。" : "已模拟 Shopify 履约完成 webhook。");
      router.refresh();
    } catch {
      setStatus("模拟 webhook 失败，请稍后再试。");
    } finally {
      setIsLoading(null);
    }
  }

  return (
    <section className="grid gap-3 rounded-md border border-ink/10 bg-white p-4">
      <p className="inline-flex items-center gap-2 text-sm font-bold text-ink">
        <Radio size={17} aria-hidden="true" />
        模拟 Shopify webhook
      </p>
      <p className="text-xs text-ink/55">当前订单状态：{orderStatusLabel(orderStatus)}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <button className="min-h-10 rounded-md bg-moss px-3 py-2 text-sm font-bold text-white hover:bg-ink disabled:opacity-60" type="button" onClick={() => send("checkout_paid")} disabled={Boolean(isLoading)}>
          {isLoading === "checkout_paid" ? "发送中..." : "模拟支付成功"}
        </button>
        <button className="min-h-10 rounded-md border border-ink/15 px-3 py-2 text-sm font-bold text-ink hover:bg-mist disabled:opacity-60" type="button" onClick={() => send("order_fulfilled")} disabled={Boolean(isLoading)}>
          {isLoading === "order_fulfilled" ? "发送中..." : "模拟履约完成"}
        </button>
      </div>
      {status ? <p className="text-xs text-ink/60">{status}</p> : null}
    </section>
  );
}
