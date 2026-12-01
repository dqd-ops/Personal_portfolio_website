import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects as defaultProjects } from '../data/projects'
import type { ProjectItem } from '../types/project'

interface ProjectsProps {
  /** 项目列表，默认读取 data/projects.ts */
  projects?: ProjectItem[]
  /** 顶部小标题 */
  eyebrow?: string
  /** 区块标题 */
  title?: string
}

/** 项目列表区块 */
export default function Projects({
  projects = defaultProjects,
  eyebrow = 'Projects / 项目',
  title = '做过的一些东西',
}: ProjectsProps) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 pb-24">
      <div className="border-t border-line pt-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</p>
        <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{title}</h2>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
