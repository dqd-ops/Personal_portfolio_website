import { Link } from 'react-router-dom'
import type { WorkItem } from '../types/work'

interface WorkCardProps {
  work: WorkItem
}

/** 作品卡片：索引页核心，点击 VIEW 进入详情页 */
export default function WorkCard({ work }: WorkCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between gap-6 border-b border-line pb-6 transition-colors duration-300 hover:border-muted">
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-muted">{work.excerpt}</p>
        <h2 className="text-2xl font-medium tracking-tight">{work.title}</h2>
      </div>

      <div className="flex items-center justify-between">
        <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
          {work.category}
        </span>

        <Link
          to={`/work/${work.slug}`}
          className="text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-paper"
          aria-label={`查看作品：${work.title}`}
        >
          View →
        </Link>
      </div>
    </article>
  )
}
