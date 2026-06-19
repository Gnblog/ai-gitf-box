import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Gift Box",
  description: "结构化 AI 礼盒生成器，包含模拟 Shopify 下单链路"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
