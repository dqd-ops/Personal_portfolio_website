import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import defaultAvatar from '../assets/avatar.svg'

interface HeroProps {
  /** 顶部小标题，例如 Index / 作品索引 */
  eyebrow?: string
  /** 大标题，可用 <span className="text-gradient"> 包裹需要强调的部分 */
  title?: ReactNode
  /** 一两句话的简介 */
  description?: string
  /** 头像地址，默认使用占位图 */
  avatarSrc?: string
  /** 头像替代文本，便于无障碍与 SEO */
  avatarAlt?: string
}

/** 默认文案：需要自定义时通过 props 覆盖 */
const defaultTitle = (
  <>
    把写下的东西，
    <span className="whitespace-nowrap text-gradient">放在这里</span>。
  </>
)

/** 首页 Hero：大标题 + 简介 + 头像，深色主题 + 渐变色强调 */
export default function Hero({
  eyebrow = 'Index / 作品集',
  title = defaultTitle,
  description = '你好，我是一名文字创作者。这里收录我的故事、片段，以及一些还没有结尾的想法。',
  avatarSrc = defaultAvatar,
  avatarAlt = '个人头像',
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* 背景渐变光晕，仅作装饰 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-accent-gradient opacity-20 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 px-6 pb-16 pt-20 sm:pt-28 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        {/* 文案区：移动端在上，桌面端在左 */}
        <div>
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs uppercase tracking-[0.3em] text-muted"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {description}
          </motion.p>
        </div>

        {/* 头像：外层渐变描边，内层深色留白 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="justify-self-start md:justify-self-end"
        >
          <div className="rounded-full bg-accent-gradient p-[2px]">
            <div className="rounded-full bg-ink p-1.5">
              {/* 首屏头像不使用懒加载，避免拖慢 LCP */}
              <img
                src={avatarSrc}
                alt={avatarAlt}
                width={176}
                height={176}
                decoding="async"
                className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
