import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, Boxes } from "lucide-react";
import { PlanCard } from "@/components/PlanCard";
import { RegeneratePlansButton } from "@/components/RegeneratePlansButton";
import { getSession } from "@/lib/store";
import { usd } from "@/lib/format";

type Props = {
  params: Promise<{ sessionId: string }>;
};

export default async function PlansPage({ params }: Props) {
  const { sessionId } = await params;
  const session = await getSession(sessionId);

  if (!session) {
    notFound();
  }

  return (
    <main className="section-shell grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link className="inline-flex items-center gap-2 text-sm font-bold text-ink/70 hover:text-coral" href="/">
          <ArrowLeft size={16} aria-hidden="true" />
          重新输入需求
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-moss">
            生成来源：{session.source === "openai" ? "OpenAI 兼容接口" : "本地 fallback 规划器"} · 使用关系记忆 {session.memoryUsed || 0} 条
          </span>
          <RegeneratePlansButton sessionId={session.id} />
        </div>
      </div>

      <section className="rounded-lg border border-ink/10 bg-white/72 p-5 shadow-soft">
        <div className="flex items-start gap-3">
          <Boxes className="mt-1 text-coral" size={24} aria-hidden="true" />
          <div>
            <h1 className="text-3xl font-black text-ink">3 个礼盒方案</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/68">
              收礼人：{session.intent.relationship} · 场景：{session.intent.occasion} · 预算：{usd(session.intent.budgetUsd)}。每个方案都从商品库中结构化组合生成，并会参考历史送礼记录避免重复推荐。
            </p>
            <p className="mt-2 max-w-3xl text-xs leading-5 text-ink/50">{session.intent.context}</p>
          </div>
        </div>
      </section>

      {session.source === "fallback" ? (
        <section className="flex items-start gap-3 rounded-lg border border-marigold/35 bg-marigold/12 p-4 text-sm text-ink shadow-soft">
          <AlertCircle className="mt-0.5 shrink-0 text-coral" size={20} aria-hidden="true" />
          <div>
            <p className="font-bold">AI 调用没有成功，当前展示的是本地 fallback 方案。</p>
            <p className="mt-1 leading-6 text-ink/68">{session.fallbackReason || "没有可用的 OpenAI 调用结果，系统已自动使用本地规划器保证流程可继续。"}</p>
          </div>
        </section>
      ) : null}

      <section className="grid gap-5 lg:grid-cols-3">
        {session.plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} sessionId={session.id} budgetUsd={session.intent.budgetUsd} />
        ))}
      </section>
    </main>
  );
}
