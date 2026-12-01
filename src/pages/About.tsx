import { motion } from 'framer-motion'
import { skills } from '../data/skills'

/** 关于我页面：个人简介、创作方向、简单经历 */
export default function About() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-24 pt-20 sm:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-muted">About / 关于我</p>
        <h1 className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">关于我</h1>
      </motion.div>

      {/* TODO: 替换为真实的个人简介 */}
      <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
        这里可以用两三句话介绍自己：你是谁、在写什么、为什么写。
      </p>

      <div className="mt-14 space-y-3">
        <h2 className="text-xs uppercase tracking-[0.2em] text-muted">创作方向</h2>
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-line px-3 py-1 text-sm text-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 space-y-3 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-[0.2em] text-muted">简单经历</h2>
        {/* TODO: 按时间顺序补充经历 */}
        <p className="text-base leading-relaxed text-muted">经历待补充。</p>
      </div>
    </section>
  )
}
