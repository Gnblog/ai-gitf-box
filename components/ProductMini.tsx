import Image from "next/image";
import { usd } from "@/lib/format";
import type { Product } from "@/lib/types";

type Props = {
  product: Product;
  showCost?: boolean;
};

export function ProductMini({ product, showCost = false }: Props) {
  return (
    <div className="grid grid-cols-[72px_1fr] gap-3 rounded-md border border-ink/10 bg-white p-2">
      <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
        <Image src={product.imageUrl} alt={product.name} fill sizes="72px" className="object-cover" />
      </div>
      <div className="min-w-0 py-1">
        <p className="truncate text-sm font-bold text-ink">{product.name}</p>
        <p className="mt-1 line-clamp-1 text-xs text-ink/55">{product.tags.slice(0, 3).join(" · ")}</p>
        <p className="mt-2 text-xs font-semibold text-coral">{showCost ? `成本 ${usd(product.costUsd)} · 售价 ${usd(product.suggestedPriceUsd)}` : "已包含在礼盒中"}</p>
      </div>
    </div>
  );
}
