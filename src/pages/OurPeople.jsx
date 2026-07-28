import COEUPDHeader from '../components/COEUPDHeader/COEUPDHeader.jsx'
import { COEUPDFooter } from './COEUPD.jsx'
import facultyBanner from '../assets/Faculty.jpg'
import './COEUPD.css'
import './OurPeople.css'

/* Person icon (24px). */
function PersonIcon({ className }) {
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
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  )
}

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
 * Our People page — heading, faculty banner, and a Faculty Directory card
 * that links onward to the full faculty listing.
 */
function OurPeople() {
  return (
    <div className="page cu-page">
      <COEUPDHeader />
      <main>
        <section className="op">
          <div className="op__inner container">
            <h1 className="op__heading">Our People</h1>

            <img className="op__banner" src={facultyBanner} alt="COE-UPD faculty" />

            <a className="op__card" href="/coeupd/our-people/faculty" aria-label="Open the Faculty Directory">
              <div className="op__card-body">
                <div className="op__card-titlerow">
                  <PersonIcon className="op__card-person" />
                  <span className="op__card-title">Faculty Directory</span>
                </div>
                <p className="op__card-desc">
                  A collaborative team of dedicated faculty members involved in
                  Centre of Excellence in Urban Planning and Design
                </p>
              </div>

              <ArrowOutward className="op__card-arrow" />
            </a>
          </div>
        </section>
      </main>
      <COEUPDFooter />
    </div>
  )
}

export default OurPeople
