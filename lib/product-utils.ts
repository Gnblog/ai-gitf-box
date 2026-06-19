import { productById } from "./catalog";
import type { Product } from "./types";

export function productsFromIds(productIds: string[]): Product[] {
  return productIds.flatMap((id) => {
    const product = productById.get(id);
    return product ? [product] : [];
  });
}

export function productTotals(productIds: string[]) {
  const products = productsFromIds(productIds);
  const suggestedTotal = products.reduce((sum, product) => sum + product.suggestedPriceUsd, 0);
  const costTotal = products.reduce((sum, product) => sum + product.costUsd, 0);

  return {
    suggestedTotal: Math.round(suggestedTotal * 100) / 100,
    costTotal: Math.round(costTotal * 100) / 100
  };
}
