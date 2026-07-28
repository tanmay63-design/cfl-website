import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import './Header.css'

/* Full menu is kept here in code. Set `visible: false` to hide an item
   from the rendered nav without removing it — flip back to show it again. */
const NAV_ITEMS = [
  { label: 'Projects', to: '/projects', visible: false },
  { label: 'Research Areas', to: '/research-areas', visible: false },
  { label: 'Team', to: '/team', visible: false },
  { label: 'Recent Updates', to: '/recent-updates', visible: false },
  { label: 'COEUPD', to: '/coeupd' },
  { label: 'Contact Us', to: '/contact-us', visible: false },
]

/* Only items not explicitly hidden are rendered. */
const VISIBLE_NAV_ITEMS = NAV_ITEMS.filter((item) => item.visible !== false)

/* Material "arrow_outward" (↗). */
function ArrowOutward({ className }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

/**
 * Site header: logo on the left, primary navigation on the right.
 * On phone the desktop nav is hidden and a hamburger button toggles a
 * full-width dropdown menu.
 */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__inner container">
        <Link className="header__logo" to="/" aria-label="City Future Lab home">
          <img src={logo} alt="City Future Lab logo" width="52" height="52" />
        </Link>

        <nav className="header__nav" aria-label="Primary">
          <ul className="header__nav-list">
            {VISIBLE_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  data-label={item.label}
                  className={({ isActive }) => isActive ? 'active' : undefined}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Phone-only menu trigger */}
        <button
          type="button"
          className="header__menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Phone-only dropdown menu */}
      <nav
        className={`header__mobile-menu container${
          menuOpen ? ' header__mobile-menu--open' : ''
        }`}
        aria-label="Mobile"
      >
        <ul className="header__menu-list">
          {VISIBLE_NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <NavLink
                className="header__menu-item"
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                <span className="header__menu-text">{item.label}</span>
                <ArrowOutward className="header__menu-arrow" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
