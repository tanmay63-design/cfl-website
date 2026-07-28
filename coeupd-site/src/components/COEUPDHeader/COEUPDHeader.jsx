import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import iitkgpLogo from '../../assets/IITKGP_Logo.png'
import coeupdLogo from '../../assets/COE_UPD_Logo.png'
import homeIcon from '../../assets/home_icon.svg'
import facebook from '../../assets/facebook-hdr.svg'
import linkedin from '../../assets/linkedin-hdr.svg'
import instagram from '../../assets/instagram-hdr.svg'
import youtube from '../../assets/youtube.svg'
import './COEUPDHeader.css'

const CONTACT_URL = 'https://coeupd.iitkgp.ac.in/about.html#contact'

/* Primary nav. Items with `to` are simple links (internal routes or external);
   items with `dropdown` reveal a hover/focus panel of external links. */
const NAV_ITEMS = [
  { label: 'Our People', to: '/coeupd/our-people', internal: true },
  {
    label: 'Courses',
    dropdown: [
      {
        label: 'Urban Renaissance Tech Program for Urban Managers',
        href: 'https://coeupd.iitkgp.ac.in/courses.html#course1',
      },
      {
        label: 'Training Programmes',
        href: 'https://coeupd.iitkgp.ac.in/courses.html#course2',
      },
      {
        label: 'Upcoming Courses',
        href: 'https://coeupd.iitkgp.ac.in/courses.html#course11upcoming',
      },
    ],
  },
  {
    label: 'Projects',
    dropdown: [
      {
        label: 'Projects',
        href: 'https://coeupd.iitkgp.ac.in/projects.html',
      },
      {
        label: 'Collaborators',
        href: 'https://coeupd.iitkgp.ac.in/projects.html#collaborators',
      },
    ],
  },
  {
    label: 'News & Events',
    dropdown: [
      {
        label: 'News',
        href: 'https://coeupd.iitkgp.ac.in/news.html',
      },
      {
        label: 'Events',
        href: 'https://coeupd.iitkgp.ac.in/events.html',
      },
    ],
  },
  { label: 'Facilities', to: 'https://coeupd.iitkgp.ac.in/facilities.html' },
]

const SOCIALS = [
  { name: 'Facebook', icon: facebook, href: '#' },
  { name: 'LinkedIn', icon: linkedin, href: '#' },
  { name: 'Instagram', icon: instagram, href: '#' },
  { name: 'YouTube', icon: youtube, href: '#' },
]

/* Material "arrow_outward" (↗). */
function ArrowOutward({ className }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

/* Small chevron indicating a dropdown. */
function ChevronDown({ className }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
    </svg>
  )
}

/* The hover/focus panel of external links shown under a dropdown nav item. */
function NavDropdown({ items }) {
  return (
    <div className="cuh__dd">
      <div className="cuh__dd-panel">
        {items.map((item) => (
          <a
            key={item.label}
            className="cuh__dd-item"
            href={item.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="cuh__dd-label">{item.label}</span>
            <ArrowOutward className="cuh__dd-arrow" />
          </a>
        ))}
      </div>
    </div>
  )
}

/**
 * COEUPD page header — a two-tier bar:
 *  1. Blue utility strip: IIT KGP identity + social links
 *  2. White main bar: COE-UPD brand block + primary navigation
 * On tablet/phone the primary nav collapses behind a hamburger.
 */
function COEUPDHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const isHome = pathname === '/coeupd' || pathname === '/'
  const isActive = (item) =>
    item.internal && item.to && pathname.startsWith(item.to)

  return (
    <header className="cuh">
      {/* ---- Top utility strip ---- */}
      <div className="cuh__top">
        <div className="cuh__inst">
          <img
            className="cuh__inst-logo"
            src={iitkgpLogo}
            alt="IIT Kharagpur logo"
            width="35"
            height="35"
          />
          <span className="cuh__inst-name">
            INDIAN INSTITUTE OF TECHNOLOGY KHARAGPUR
          </span>
        </div>

        <div className="cuh__socials">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              className="cuh__social"
              href={s.href}
              aria-label={s.name}
            >
              <img src={s.icon} alt="" width="24" height="24" />
            </a>
          ))}
        </div>
      </div>

      {/* ---- Main bar ---- */}
      <div className="cuh__main">
        <Link className="cuh__brand" to="/coeupd" aria-label="COE-UPD home">
          <img
            className="cuh__brand-logo"
            src={coeupdLogo}
            alt="COE-UPD logo"
            width="95"
            height="95"
          />
          <span className="cuh__brand-text">
            <span className="cuh__brand-title">
              CENTRE OF EXCELLENCE IN URBAN PLANNING &amp; DESIGN
            </span>
            <span className="cuh__brand-sub">
              ARCHITECTURE &amp; REGIONAL PLANNING
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="cuh__nav" aria-label="Primary">
          <Link
            className={`cuh__home${isHome ? ' cuh__home--active' : ''}`}
            to="/coeupd"
            aria-label="Home"
            aria-current={isHome ? 'page' : undefined}
          >
            <img src={homeIcon} alt="" width="24" height="24" />
          </Link>

          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="cuh__navitem">
                <button
                  type="button"
                  className="cuh__link cuh__link--has-dd"
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="cuh__link-chevron" />
                </button>
                <NavDropdown items={item.dropdown} />
              </div>
            ) : item.internal ? (
              <Link
                key={item.label}
                className={`cuh__link${isActive(item) ? ' cuh__link--active' : ''}`}
                to={item.to}
                aria-current={isActive(item) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                className="cuh__link"
                href={item.to}
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ),
          )}

          <a
            className="cuh__contact"
            href={CONTACT_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span>Contact Us</span>
            <ArrowOutward className="cuh__contact-arrow" />
          </a>
        </nav>

        {/* Phone-only menu trigger */}
        <button
          type="button"
          className="cuh__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* ---- Mobile dropdown ---- */}
      <nav
        className={`cuh__mobile${menuOpen ? ' cuh__mobile--open' : ''}`}
        aria-label="Mobile"
      >
        <Link
          className={`cuh__mobile-home${isHome ? ' cuh__mobile-link--active' : ''}`}
          to="/coeupd"
          onClick={() => setMenuOpen(false)}
        >
          <img src={homeIcon} alt="" width="24" height="24" />
          <span>Home</span>
        </Link>

        {NAV_ITEMS.map((item) =>
          item.dropdown ? (
            <div key={item.label} className="cuh__mobile-group">
              <span className="cuh__mobile-group-label">{item.label}</span>
              {item.dropdown.map((sub) => (
                <a
                  key={sub.label}
                  className="cuh__mobile-sublink"
                  href={sub.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  {sub.label}
                </a>
              ))}
            </div>
          ) : item.internal ? (
            <Link
              key={item.label}
              className={`cuh__mobile-link${isActive(item) ? ' cuh__mobile-link--active' : ''}`}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ) : (
            <a
              key={item.label}
              className="cuh__mobile-link"
              href={item.to}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ),
        )}

        <a
          className="cuh__contact cuh__mobile-contact"
          href={CONTACT_URL}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          <span>Contact Us</span>
          <ArrowOutward className="cuh__contact-arrow" />
        </a>
      </nav>
    </header>
  )
}

export default COEUPDHeader
