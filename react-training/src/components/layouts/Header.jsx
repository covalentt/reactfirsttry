 
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/service', label: 'Service' },
  { to: '/contact', label: 'Contact us' },
]

const navLinkClass = ({ isActive }) =>
  [
    'text-sm font-semibold tracking-[0.16em] uppercase transition-colors duration-200',
    isActive ? 'text-white' : 'text-white hover:text-white',
  ].join(' ')

const Header = () => {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 backdrop-blur"
      style={{ backgroundColor: '#020617' }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link
          to="/"
          className="text-2xl font-semibold tracking-[0.18em] text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Harrington &amp; Cole
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-6">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} style={{ color: '#ffffff' }}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
        >
          Contact us
        </Link>
      </div>
    </header>
  )
}

export default Header