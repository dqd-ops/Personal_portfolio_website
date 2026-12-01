// TODO: 替换为真实邮箱
const EMAIL = 'hello@example.com'

/** 页脚：统一的 Contact 联系模块 */
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} 个人作品集</p>

        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-[0.2em]">Contact</span>
          <a
            href={`mailto:${EMAIL}`}
            className="transition-colors hover:text-paper hover:underline hover:underline-offset-4"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </footer>
  )
}
