import Link from "next/link";
import { notFound } from "next/navigation";
import { Gift } from "lucide-react";
import { ClaimGiftForm } from "@/components/gift/ClaimGiftForm";
import { RecipientPreferenceForm } from "@/components/gift/RecipientPreferenceForm";
import { ProductMini } from "@/components/ProductMini";
import { orderStatusLabel } from "@/lib/format";
import { productsFromIds } from "@/lib/product-utils";
import { getGift } from "@/lib/store";

type Props = {
  params: Promise<{ giftId: string }>;
};

export default async function GiftPage({ params }: Props) {
  const { giftId } = await params;
  const gift = await getGift(giftId);

  if (!gift) {
    notFound();
  }

  const selectedProducts = productsFromIds(gift.selectedPlan.productIds);

  return (
    <main className="section-shell grid min-h-screen content-center gap-6">
      <section className="mx-auto grid w-full max-w-4xl gap-6 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft lg:grid-cols-[1fr_0.92fr]">
        <div className="grid content-between gap-6 bg-ink p-6 text-white">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-sm font-semibold">
              <Gift size={16} aria-hidden="true" />
              来自 {gift.senderName} 的礼物
            </p>
            <h1 className="text-4xl font-black leading-tight">{gift.selectedPlan.name}</h1>
            <p className="mt-4 text-base leading-7 text-white/78">{gift.selectedPlan.blessing}</p>
            <p className="mt-4 inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white/82">订单状态：{orderStatusLabel(gift.orderStatus)}</p>
          </div>
          <div className="rounded-md bg-white/10 p-4">
            <p className="text-sm font-bold">包装风格</p>
            <p className="mt-1 text-sm leading-6 text-white/72">{gift.selectedPlan.packagingStyle}</p>
          </div>
        </div>

        <div className="grid gap-5 p-6">
          <div>
            <h2 className="text-xl font-black text-ink">礼盒内容</h2>
            <p className="mt-1 text-sm text-ink/60">收礼人可以看到商品内容，但不会看到成本。</p>
          </div>

          <div className="grid gap-3">
            {selectedProducts.map((product) => (
              <ProductMini key={product.id} product={product} />
            ))}
          </div>

          <ClaimGiftForm />

          <RecipientPreferenceForm giftId={gift.id} preferences={gift.recipientPreferences} />
          {gift.recipientAuthorizedAt ? <p className="text-xs text-moss">收礼人偏好已授权保存，后续推荐会参考。</p> : null}
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-4xl justify-between gap-3 text-sm">
        <Link className="font-bold text-coral hover:text-ink" href="/">
          再创建一个礼物
        </Link>
        <Link className="font-bold text-moss hover:text-ink" href="/memory">
          查看关系记忆
        </Link>
      </div>
    </main>
  );
}
