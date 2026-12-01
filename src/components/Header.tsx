import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Index', end: true },
  { to: '/about', label: 'About', end: false },
]

/** 顶部导航：所有页面都可跳回作品索引 */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <NavLink
          to="/"
          className="text-sm font-medium uppercase tracking-[0.25em] transition-opacity hover:opacity-70"
        >
          Portfolio
        </NavLink>

        <nav className="flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `transition-colors hover:text-paper ${isActive ? 'text-paper' : 'text-muted'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
