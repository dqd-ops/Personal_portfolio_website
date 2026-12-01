import { Link, useParams } from 'react-router-dom'
import { works } from '../data/works'

/** 作品详情页（动态路由 /work/:slug） */
export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>()
  const work = works.find((item) => item.slug === slug)

  // 链接不存在时给出回退入口
  if (!work) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-24 pt-20">
        <h1 className="text-3xl font-medium tracking-tight">没有找到这篇作品</h1>
        <p className="mt-4 text-muted">链接可能已经失效。</p>
        <Link
          to="/"
          className="mt-8 inline-block text-sm text-muted underline underline-offset-4 transition-colors hover:text-paper"
        >
          ← 返回作品索引
        </Link>
      </section>
    )
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-6 pb-24 pt-20 sm:pt-28">
      <Link
        to="/"
        className="text-xs uppercase tracking-[0.3em] text-muted transition-colors hover:text-paper"
      >
        ← Index
      </Link>

      <header className="mt-8 space-y-4 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="rounded-full border border-line px-3 py-1">{work.category}</span>
          <time>{work.date}</time>
        </div>
        <h1 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
          {work.title}
        </h1>
        <p className="text-muted">{work.excerpt}</p>
      </header>

      <div className="mt-10 space-y-6 text-base leading-8 sm:text-lg">
        {work.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* 可选的创作手记 */}
      {work.notes && (
        <aside className="mt-14 border-l-2 border-line pl-6 text-sm leading-7 text-muted">
          <p className="mb-2 text-xs uppercase tracking-[0.2em]">创作手记</p>
          <p>{work.notes}</p>
        </aside>
      )}
    </article>
  )
}
