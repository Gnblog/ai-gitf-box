import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell grid min-h-screen content-center text-center">
      <div className="mx-auto max-w-md rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
        <h1 className="text-3xl font-black text-ink">没有找到礼物记录</h1>
        <p className="mt-2 text-sm text-ink/60">这条 demo 记录可能还没有创建，或本地模拟数据已被清空。</p>
        <Link className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-moss" href="/">
          创建新的礼物
        </Link>
      </div>
    </main>
  );
}
