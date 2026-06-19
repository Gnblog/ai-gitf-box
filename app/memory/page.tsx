import Link from "next/link";
import { ArrowLeft, Clock3, History } from "lucide-react";
import { productById } from "@/lib/catalog";
import { shortDate } from "@/lib/format";
import { listMemories } from "@/lib/store";

export default async function MemoryPage() {
  const memories = await listMemories();

  return (
    <main className="section-shell grid gap-6">
      <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-ink/70 hover:text-coral" href="/">
        <ArrowLeft size={16} aria-hidden="true" />
        返回生成页
      </Link>

      <section className="rounded-lg border border-ink/10 bg-white/75 p-5 shadow-soft">
        <div className="flex items-start gap-3">
          <History className="mt-1 text-coral" size={26} aria-hidden="true" />
          <div>
            <h1 className="text-3xl font-black text-ink">关系记忆</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/65">
              这里记录收礼对象、用户输入 context、已选择礼盒和已送商品，并生成一个模拟下次提醒。后续推荐可以复用这些关系信号，也能避免重复送礼。
            </p>
          </div>
        </div>
      </section>

      {memories.length === 0 ? (
        <section className="rounded-lg border border-dashed border-ink/20 bg-white/60 p-8 text-center">
          <p className="font-bold text-ink">还没有关系记忆。</p>
          <p className="mt-2 text-sm text-ink/60">生成方案并选择一个礼盒后，会自动创建第一条记录。</p>
        </section>
      ) : (
        <section className="grid gap-4">
          {memories.map((memory) => {
            const names = memory.productIds.map((id) => productById.get(id)?.name).filter(Boolean);
            return (
              <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft" key={memory.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black text-ink">{memory.recipientLabel}</h2>
                    <p className="mt-1 text-sm text-ink/55">{shortDate(memory.createdAt)}</p>
                  </div>
                  <p className="rounded-full bg-moss/10 px-3 py-1 text-xs font-bold text-moss">{memory.relationship}</p>
                </div>

                <p className="mt-4 text-sm leading-6 text-ink/70">{memory.context}</p>
                <p className="mt-3 text-sm font-semibold text-ink">已送商品：{names.join(" · ")}</p>

                <div className="mt-4 grid gap-3 rounded-md bg-mist p-4 text-sm text-ink/70 sm:grid-cols-2">
                  <p>
                    <Clock3 className="mb-2 text-coral" size={18} aria-hidden="true" />
                    <span className="font-bold text-ink">下次提醒：</span> {memory.nextReminder}
                  </p>
                  <p>
                    <span className="font-bold text-ink">下次建议：</span> {memory.nextSuggestion}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
