import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { skills } from '../data/skills'

// TODO: 替换为真实邮箱
const EMAIL = 'hello@example.com'

/** 三段自我介绍 */
const paragraphs = [
  '我是一名大学生，正在学习全栈开发，也在尝试把 AI 能力放进真实的项目里。',
  '目前的学习重点是前端基础、后端接口与数据库，以及如何把模型接进一个能用的产品。我在做一些小项目来练习，也会把过程和踩过的坑记录下来。',
  '这个作品集用来放我完成的项目和仍在进行中的想法。如果你对我的作品感兴趣，或者愿意交流学习方向，欢迎写信给我。',
]

/** About 页面：极简排版、文字优先 */
export default function About() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 pb-24 pt-20 sm:pt-28">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-muted">About / 关于我</p>
        <h1 className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">关于我</h1>
      </motion.header>

      {/* 三段自我介绍，依次柔和渐入 */}
      <div className="mt-10 space-y-6 text-base leading-8 text-muted sm:text-lg">
        {paragraphs.map((text, index) => (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
          >
            {text}
          </motion.p>
        ))}
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.36 }}
        className="mt-12"
      >
        <h2 className="text-xs uppercase tracking-[0.2em] text-muted">创作标签</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-line px-3 py-1 text-sm text-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.44 }}
        className="mt-12 border-t border-line pt-8"
      >
        <h2 className="text-xs uppercase tracking-[0.2em] text-muted">联系</h2>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-3 inline-block text-lg text-paper underline decoration-line underline-offset-8 transition-colors hover:decoration-paper"
        >
          {EMAIL}
        </a>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.52 }}
        className="mt-16"
      >
        <Link
          to="/"
          className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-paper"
        >
          ← 返回首页
        </Link>
      </motion.div>
    </article>
  )
}
