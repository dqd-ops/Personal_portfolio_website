import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import WorkCard from '../components/WorkCard'
import { works } from '../data/works'

/** 首页 / 作品总索引页 */
export default function Home() {
  return (
    <>
      <Hero
        eyebrow="Index / 作品索引"
        title={
          <>
            把写下的东西，
            <span className="whitespace-nowrap text-gradient">放在这里</span>。
          </>
        }
        description="你好，我是一名文字创作者。这里收录我的故事、片段，以及一些还没有结尾的想法。"
        avatarAlt="个人头像"
      />

      <section className="mx-auto w-full max-w-5xl px-6 pb-24">
        {works.length > 0 ? (
          <div className="grid gap-10 sm:grid-cols-2">
            {works.map((work, index) => (
              <motion.div
                key={work.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <WorkCard work={work} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="border-t border-line pt-10 text-sm text-muted">
            作品正在整理中，敬请期待。
          </p>
        )}
      </section>

      {/* 项目列表：截图 + 标题 + 描述 + 技术栈标签 */}
      <Projects />
    </>
  )
}
