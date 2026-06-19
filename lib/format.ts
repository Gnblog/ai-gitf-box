export function usd(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function shortDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}

export function orderStatusLabel(status?: string) {
  switch (status) {
    case "paid":
      return "已支付";
    case "fulfilled":
      return "已履约";
    case "checkout_created":
      return "已创建 checkout";
    default:
      return "待下单";
  }
}
