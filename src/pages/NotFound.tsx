import { Link } from 'react-router-dom'

/** 404 页面 */
export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-24 pt-20 sm:pt-28">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">404</p>
      <h1 className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">页面不存在</h1>
      <p className="mt-4 text-muted">你访问的页面可能已被移动或删除。</p>
      <Link
        to="/"
        className="mt-8 inline-block text-sm text-muted underline underline-offset-4 transition-colors hover:text-paper"
      >
        ← 返回作品索引
      </Link>
    </section>
  )
}
