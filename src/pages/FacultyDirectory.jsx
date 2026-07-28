import { useState, useMemo } from 'react'
import COEUPDHeader from '../components/COEUPDHeader/COEUPDHeader.jsx'
import { COEUPDFooter } from './COEUPD.jsx'
import facultyData from '../assets/faculty/faculty-data.json'
import './COEUPD.css'
import './FacultyDirectory.css'

/* Bundle every faculty photo; key the resolved URLs by file name so each
   record's `image` field can be looked up. */
const FACULTY_IMAGES = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/faculty/*.jpg', { eager: true, import: 'default' }),
  ).map(([path, url]) => [path.split('/').pop(), url]),
)

const FACULTY = facultyData.faculty.map((f) => ({
  ...f,
  img: FACULTY_IMAGES[f.image],
}))

const FILTERS = [
  { id: 'all-faculty', label: 'All Faculty' },
  { id: 'core-leadership', label: 'Core Leadership Team' },
  { id: 'internal-monitoring', label: 'Internal Monitoring Cum Advisory Committee' },
  { id: 'standing-finance', label: 'Standing Finance Committee' },
]

/* ---- Icons ---- */
function SearchIcon({ className }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.49 4.49 0 0 1 9.5 14z" />
    </svg>
  )
}

function CheckIcon({ className }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  )
}

function PhoneIcon({ className }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  )
}

function MailIcon({ className }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 6 10 7 10-7" />
    </svg>
  )
}

function ArrowOutward({ className }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

/* ---- Faculty card ---- */
function FacultyCard({ person }) {
  return (
    <article className="fd-card">
      <div
        className="fd-card__photo"
        style={{ backgroundImage: `url(${person.img})` }}
        role="img"
        aria-label={person.name}
      />

      <div className="fd-card__body">
        <div className="fd-card__id">
          <h3 className="fd-card__name">{person.name.toUpperCase()}</h3>
          <p className="fd-card__role">
            {person.role}, {person.department}
          </p>
        </div>

        <div className="fd-card__contact">
          <span className="fd-card__label">Contact</span>
          {person.phone && (
            <a className="fd-card__row" href={`tel:${person.phone}`}>
              <PhoneIcon className="fd-card__icon" />
              <span>{person.phone}</span>
            </a>
          )}
          <a className="fd-card__row" href={`mailto:${person.email}`}>
            <MailIcon className="fd-card__icon" />
            <span className="fd-card__email">{person.email}</span>
          </a>
        </div>

        <div className="fd-card__profile">
          <span className="fd-card__label">Link To Profile</span>
          <a
            className="fd-card__profile-link"
            href={person.profile}
            target="_blank"
            rel="noreferrer"
          >
            <span>{person.name.toUpperCase()}</span>
            <ArrowOutward className="fd-card__profile-arrow" />
          </a>
        </div>
      </div>
    </article>
  )
}

/**
 * Faculty Directory page — searchable / filterable list of faculty cards.
 */
function FacultyDirectory() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all-faculty')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FACULTY.filter((f) => {
      const matchesName = !q || f.name.toLowerCase().includes(q)
      /* Only "All Faculty" carries members today; committee tagging can be
         added to the data later without touching this logic. */
      const matchesGroup = activeFilter === 'all-faculty'
      return matchesName && matchesGroup
    })
  }, [query, activeFilter])

  return (
    <div className="page cu-page">
      <COEUPDHeader />
      <main>
        <section className="fd">
          <div className="fd__inner container">
            {/* ---- Heading ---- */}
            <header className="fd__head">
              <h1 className="fd__title">Faculty Directory</h1>
              <p className="fd__subtitle">
                A collaborative team of dedicated faculty members involved in
                Centre of Excellence in Urban Planning and Design
              </p>
            </header>

            {/* ---- Controls ---- */}
            <div className="fd__controls">
              <div className="fd__group">
                <span className="fd__group-label">Search</span>
                <div className="fd__search">
                  <SearchIcon className="fd__search-icon" />
                  <input
                    className="fd__search-input"
                    type="text"
                    placeholder="Search By Name"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search faculty by name"
                  />
                </div>
              </div>

              <div className="fd__group">
                <span className="fd__group-label">Filter By</span>
                <div className="fd__filters" role="group" aria-label="Filter by group">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id
                    return (
                      <button
                        key={f.id}
                        type="button"
                        className={`fd__filter${active ? ' fd__filter--active' : ''}`}
                        aria-pressed={active}
                        onClick={() => setActiveFilter(f.id)}
                      >
                        <span className="fd__check">{active && <CheckIcon />}</span>
                        <span className="fd__filter-label">{f.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* ---- Faculty list ---- */}
            <div className="fd__list">
              {results.length > 0 ? (
                results.map((person) => (
                  <FacultyCard key={person.email} person={person} />
                ))
              ) : (
                <p className="fd__empty">No faculty match your search.</p>
              )}
            </div>
          </div>
        </section>
      </main>
      <COEUPDFooter />
    </div>
  )
}

export default FacultyDirectory
