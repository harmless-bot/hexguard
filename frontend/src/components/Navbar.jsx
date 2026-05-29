import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { path: '/',         label: 'Home',     shortcut: '01' },
  { path: '/research', label: 'Research', shortcut: '02' },
  { path: '/lab',      label: 'Lab',      shortcut: '03' },
  { path: '/projects', label: 'Projects', shortcut: '04' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container navbar-inner">
        {/* Brand */}
        <NavLink to="/" className="navbar-brand">
          <span className="brand-hex">[</span>
          <span className="brand-name">HEX</span>
          <span className="brand-accent">GUARD</span>
          <span className="brand-hex">]</span>
        </NavLink>

        {/* Desktop nav */}
        <ul className="navbar-links" role="list">
          {NAV_LINKS.map(link => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                <span className="nav-shortcut">{link.shortcut}.</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Status indicator */}
        <div className="navbar-status">
          <span className="status-dot" aria-hidden="true" />
          <span className="status-text mono">SYSTEM ONLINE</span>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={`nav-toggle ${menuOpen ? 'nav-toggle--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar-mobile">
          <ul role="list">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => `nav-mobile-link ${isActive ? 'nav-mobile-link--active' : ''}`}
                >
                  <span className="nav-shortcut">{link.shortcut}.</span>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
