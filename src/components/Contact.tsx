// TODO: 替换为真实邮箱
const EMAIL = 'hello@example.com'

// 可选社交链接
const socials = [{ label: 'GitHub', href: 'https://github.com/dqd-ops' }]

/** 联系区块：邮箱 + 可选社交链接 */
export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 pb-24 pt-10">
      <div className="border-t border-line pt-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Contact / 联系</p>
        <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">有想法，随时联系</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          约稿、合作，或者只是想聊聊，都可以发邮件给我。
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 inline-block text-2xl font-medium tracking-tight text-gradient transition-opacity hover:opacity-80 sm:text-3xl"
        >
          {EMAIL}
        </a>

        <ul className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-paper"
              >
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
