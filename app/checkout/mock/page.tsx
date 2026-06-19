import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard, ExternalLink, Gift } from "lucide-react";
import { EditGiftTextForm } from "@/components/gift/EditGiftTextForm";
import { MockWebhookButtons } from "@/components/gift/MockWebhookButtons";
import { orderStatusLabel, usd } from "@/lib/format";
import { productsFromIds, productTotals } from "@/lib/product-utils";
import { getGift } from "@/lib/store";

type Props = {
  searchParams: Promise<{ giftId?: string }>;
};

export default async function MockCheckoutPage({ searchParams }: Props) {
  const { giftId } = await searchParams;
  const gift = giftId ? await getGift(giftId) : null;

  if (!gift) {
    notFound();
  }

  const selectedProducts = productsFromIds(gift.selectedPlan.productIds);
  const totals = productTotals(gift.selectedPlan.productIds);

  return (
    <main className="section-shell grid min-h-screen content-center">
      <section className="mx-auto grid w-full max-w-3xl gap-5 rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
        <div className="flex items-start gap-3">
          <CreditCard className="mt-1 text-coral" size={28} aria-hidden="true" />
          <div>
            <h1 className="text-3xl font-black text-ink">模拟 Shopify 下单页</h1>
            <p className="mt-2 text-sm leading-6 text-ink/68">
              这个页面用于演示选择礼盒后进入 Shopify 付款链路。正式版本会调用 Shopify Storefront API 创建购物车，并跳转到真实 checkoutUrl。
            </p>
          </div>
        </div>

        <div className="rounded-md bg-mist p-4">
          <p className="text-sm font-bold text-ink">{gift.selectedPlan.name}</p>
          <p className="mt-1 text-sm text-ink/60">{selectedProducts.map((product) => product.name).join(" · ")}</p>
          <p className="mt-2 text-xs font-semibold text-moss">当前订单状态：{orderStatusLabel(gift.orderStatus)}</p>
          <div className="mt-4 flex items-end justify-between gap-4">
            <p className="text-xs font-semibold text-ink/50">商品售价合计</p>
            <p className="text-3xl font-black text-coral">{usd(totals.suggestedTotal)}</p>
          </div>
        </div>

        <EditGiftTextForm giftId={gift.id} blessing={gift.selectedPlan.blessing} packagingStyle={gift.selectedPlan.packagingStyle} />

        <MockWebhookButtons giftId={gift.id} orderStatus={gift.orderStatus} />

        <div className="grid gap-2 sm:grid-cols-2">
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-moss"
            href="https://www.shopify.com/checkout"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} aria-hidden="true" />
            模拟 Shopify 支付
          </a>
          <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ink/15 px-4 py-2.5 text-sm font-bold text-ink hover:bg-mist" href={gift.giftLink}>
            <Gift size={18} aria-hidden="true" />
            查看收礼人 Gift Link
          </Link>
        </div>
      </section>
    </main>
  );
}
