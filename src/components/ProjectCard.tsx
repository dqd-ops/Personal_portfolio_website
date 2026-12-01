import type { ProjectItem } from '../types/project'

interface ProjectCardProps {
  project: ProjectItem
}

/** 项目卡片：截图 + 标题 + 描述 + 技术栈标签 */
export default function ProjectCard({ project }: ProjectCardProps) {
  const content = (
    <>
      {/* 截图：固定比例占位，避免图片加载时布局抖动 */}
      <div className="overflow-hidden rounded-xl border border-line transition-colors duration-300 group-hover:border-muted">
        <img
          src={project.image}
          alt={`${project.title} 截图`}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
          {project.year && <span className="text-xs text-muted">{project.year}</span>}
        </div>

        <p className="text-sm leading-relaxed text-muted">{project.description}</p>

        {/* 技术栈标签 */}
        <ul className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.link && (
          <span className="inline-block pt-1 text-xs uppercase tracking-[0.25em] text-muted transition-colors group-hover:text-paper">
            查看项目 →
          </span>
        )}
      </div>
    </>
  )

  // 有链接时整张卡片可点击，无链接时保持纯展示
  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/40"
      >
        {content}
      </a>
    )
  }

  return <article className="group">{content}</article>
}
