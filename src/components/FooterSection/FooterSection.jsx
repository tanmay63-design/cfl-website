import { Link } from 'react-router-dom'
import logo from '../../assets/logo.webp'
import facebook from '../../assets/facebook.svg'
import linkedin from '../../assets/linkedin.svg'
import instagram from '../../assets/instagram.svg'
import './FooterSection.css'

const QUICK_LINKS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Research Areas', to: '/research-areas' },
  { label: 'Team', to: '/team' },
  { label: 'Recent Updates', to: '/recent-updates' },
  { label: 'Contact Us', to: '/contact-us' },
]

const SOCIALS = [
  { name: 'Facebook', icon: facebook, href: '#' },
  { name: 'LinkedIn', icon: linkedin, href: '#' },
  { name: 'Instagram', icon: instagram, href: '#' },
]

const PHONE_NUMBERS = ['+91-3222-283202', '+91-9433944708']

/* Simple envelope icon (24px). */
function MailIcon({ className }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 6 10 7 10-7" />
    </svg>
  )
}

/* Simple phone handset icon (24px). */
function PhoneIcon({ className }) {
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
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  )
}

function FooterSection() {
  return (
    <footer className="footer">
      <div className="footer__divider" />

      <div className="footer__content container">
        {/* ---- Column 1: Logo / Address / Socials ---- */}
        <div className="footer__col footer__col--1">
          <div className="footer__logo-info">
            <img className="footer__logo" src={logo} alt="City Future Lab logo" />
            <span className="footer__labname">City Future Lab</span>
            <p className="footer__address">
              {`Department of Architecture and Regional Planning,
Indian Institute of Technology, Kharagpur,
West Bengal, India - 721302`}
            </p>
          </div>

          <div className="footer__social">
            <h3 className="footer__heading">Socials</h3>
            <div className="footer__social-icons">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  className="footer__social-link"
                  href={s.href}
                  aria-label={s.name}
                >
                  <img src={s.icon} alt="" width="36" height="36" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ---- Column 2: Quick Links ---- */}
        <nav className="footer__col footer__col--2" aria-label="Quick links">
          <h3 className="footer__heading">Quick Links</h3>
          <div className="footer__links">
            {QUICK_LINKS.map((link) => (
              <Link key={link.label} className="footer__link" to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* ---- Column 3: Contact Info ---- */}
        <div className="footer__col footer__col--3">
          <div className="footer__block">
            <h3 className="footer__heading">Email</h3>
            <a className="footer__row footer__contact" href="mailto:debapratim.pandit@gmail.com">
              <MailIcon className="footer__icon" />
              <span className="footer__contact-text footer__email">
                debapratim.pandit@gmail.com
              </span>
            </a>
          </div>

          <div className="footer__block">
            <h3 className="footer__heading">Contact Number</h3>
            <div className="footer__phones">
              {PHONE_NUMBERS.map((num, i) => (
                <a
                  key={i}
                  className="footer__row footer__phone-row footer__contact"
                  href={`tel:${num}`}
                >
                  <PhoneIcon className="footer__icon" />
                  <span className="footer__contact-text">{num}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
