import { Link, NavLink } from 'react-router-dom'

/** 顶部导航：首页锚点 + 独立 About 页面 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="text-sm font-medium uppercase tracking-[0.25em] transition-opacity hover:opacity-70"
        >
          Portfolio
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link to="/#projects" className="text-muted transition-colors hover:text-paper">
            Index
          </Link>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition-colors hover:text-paper ${isActive ? 'text-paper' : 'text-muted'}`
            }
          >
            About
          </NavLink>
          <Link to="/#contact" className="text-muted transition-colors hover:text-paper">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
