import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// TODO: 替换为真实邮箱
const EMAIL = 'hello@example.com'

/** 站点简短描述 */
const SITE_DESCRIPTION = '记录一名学生的学习与实践：项目、笔记，以及还在进行中的想法。'

/** 返回顶部按钮：下滚 400px 后出现（PRD 交互要求） */
function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="返回顶部"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink/90 text-sm text-muted backdrop-blur transition-colors hover:border-muted hover:text-paper"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/**
 * 全站页脚：站点描述、邮箱、版权信息。
 * 桌面端左右排布，移动端上下堆叠；链接 hover 仅变色。
 */
export default function Footer() {
  return (
    <>
      <footer className="border-t border-line">
        <div className="mx-auto grid w-full max-w-2xl gap-4 px-6 py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10 sm:gap-y-3">
          <p className="text-sm leading-relaxed text-muted">{SITE_DESCRIPTION}</p>

          <a
            href={`mailto:${EMAIL}`}
            className="text-sm text-muted transition-colors hover:text-paper"
          >
            {EMAIL}
          </a>

          <p className="text-xs text-muted/60">© {new Date().getFullYear()} 个人作品集</p>
        </div>
      </footer>
      <BackToTopButton />
    </>
  )
}
