import Link from "next/link";
import { ArrowRight, Boxes, BrainCircuit, ShoppingBag } from "lucide-react";
import { GiftRequestForm } from "@/components/GiftRequestForm";
import { products } from "@/lib/catalog";

export default function Home() {
  return (
    <main>
      <section className="section-shell grid min-h-screen content-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="grid gap-6">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-sm font-semibold text-moss">
              <BrainCircuit size={16} aria-hidden="true" />
              AI 做礼盒决策，不是普通货架电商
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl">AI Gift Box</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
              用户只需要输入送礼 context。系统会结合收礼人关系、场景、喜好和预算，从固定商品库里生成 3 个可购买、可解释的礼盒方案。
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-ink/10 bg-white/70 p-3">
              <Boxes className="mb-3 text-coral" size={22} aria-hidden="true" />
              <p className="text-sm font-bold text-ink">{products.length} 个模拟商品</p>
              <p className="text-xs leading-5 text-ink/58">当前商品库真实数量；AI 不允许编造。</p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white/70 p-3">
              <BrainCircuit className="mb-3 text-moss" size={22} aria-hidden="true" />
              <p className="text-sm font-bold text-ink">结构化方案</p>
              <p className="text-xs leading-5 text-ink/58">前端可直接渲染。</p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white/70 p-3">
              <ShoppingBag className="mb-3 text-marigold" size={22} aria-hidden="true" />
              <p className="text-sm font-bold text-ink">下单链路</p>
              <p className="text-xs leading-5 text-ink/58">模拟 Shopify 跳转。</p>
            </div>
          </div>

          <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-coral hover:text-ink" href="/memory">
            查看关系记忆
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <GiftRequestForm />
      </section>

      <section className="border-t border-ink/10 bg-white/55">
        <div className="section-shell">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-ink">商品库</h2>
              <p className="mt-1 text-sm text-ink/60">AI 只能从这些商品里选择，不能凭空生成。</p>
            </div>
            <p className="text-sm font-semibold text-moss">{products.length} 个商品</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div className="rounded-md border border-ink/10 bg-white px-3 py-2" key={product.id}>
                <p className="text-sm font-bold text-ink">{product.name}</p>
                <p className="mt-1 text-xs text-ink/50">{product.tags.slice(0, 4).join(" · ")}</p>
                <p className="mt-1 text-xs font-semibold text-coral">建议售价 {product.suggestedPriceUsd} 美元 · 成本 {product.costUsd} 美元</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
