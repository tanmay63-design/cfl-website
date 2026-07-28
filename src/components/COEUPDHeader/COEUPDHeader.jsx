import { useState } from 'react'
import { Link } from 'react-router-dom'
import iitkgpLogo from '../../assets/IITKGP_Logo.png'
import coeupdLogo from '../../assets/COE_UPD_Logo.png'
import homeIcon from '../../assets/home_icon.svg'
import facebook from '../../assets/facebook-hdr.svg'
import linkedin from '../../assets/linkedin-hdr.svg'
import instagram from '../../assets/instagram-hdr.svg'
import youtube from '../../assets/youtube.svg'
import './COEUPDHeader.css'

const NAV_ITEMS = [
  { label: 'Our People', to: '/coeupd/our-people', active: true },
  { label: 'Courses', to: '#' },
  { label: 'Projects', to: '#' },
  { label: 'News & Events', to: '#' },
  { label: 'Facilities', to: '#' },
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

/**
 * COEUPD page header — a two-tier bar:
 *  1. Blue utility strip: IIT KGP identity + social links
 *  2. White main bar: COE-UPD brand block + primary navigation
 * On tablet/phone the primary nav collapses behind a hamburger.
 */
function COEUPDHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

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
              (CENTRE OF EXCELLENCE IN URBAN PLANNING &amp; DESIGN)
            </span>
            <span className="cuh__brand-sub">
              ARCHITECTURE &amp; REGIONAL PLANNING
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="cuh__nav" aria-label="Primary">
          <a className="cuh__home" href="#" aria-label="Home">
            <img src={homeIcon} alt="" width="24" height="24" />
          </a>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              className={`cuh__link${item.active ? ' cuh__link--active' : ''}`}
              href={item.to}
            >
              {item.label}
            </a>
          ))}

          <a className="cuh__contact" href="#">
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
        <a className="cuh__mobile-home" href="#" onClick={() => setMenuOpen(false)}>
          <img src={homeIcon} alt="" width="24" height="24" />
          <span>Home</span>
        </a>

        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            className={`cuh__mobile-link${item.active ? ' cuh__mobile-link--active' : ''}`}
            href={item.to}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}

        <a
          className="cuh__contact cuh__mobile-contact"
          href="#"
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
