import { useState } from 'react'
import { Link } from 'react-router-dom'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './RecentUpdatesSection.css'

const PLACEHOLDER_CARDS = [1, 2].map((id) => ({
  id,
  date: 'Coming Soon',
  heading: 'Upcoming Article Title',
  link: '#',
}))

const PUBLICATIONS_CARDS = [
  {
    id: 1,
    date: '17 February 2026',
    heading: 'Review of Vehicle Ownership Research: Insights from the Global South',
    link: '/updates/vehicle-ownership-review',
  },
  {
    id: 2,
    date: '09 February 2026',
    heading: 'New Publication Alert: Do Travel and Location Attitudes Differ Between Households Seeking Rental and Ownership Housing',
    link: '/updates/travel-attitudes-publication',
  },
  {
    id: 3,
    date: '11 November 2025',
    heading: 'New Publication Alert: Decision Trajectories in the Residential Relocation Process',
    link: '/updates/residential-relocation-publication',
  },
]

/* The first Recent Events card is the real WCTR 2026 article.
   Add future articles here in chronological order. */
const RECENT_EVENTS_CARDS = [
  {
    id: 1,
    date: '09 July 2026',
    heading: 'City Future Lab Presents Seven Research Papers at WCTR 2026',
    link: '/updates/wctr-2026',
  },
  {
    id: 2,
    date: '01 July 2026',
    heading: "Celebrating Prof. Debapratim Pandit's New Leadership Appointments",
    link: '/updates/prof-pandit-appointments',
  },
  {
    id: 3,
    date: '20 June 2026',
    heading: 'Seven City Future Lab Papers Accepted for WCTR 2026',
    link: '/updates/wctr-2026-accepted',
  },
]

const CATEGORIES = [
  { key: 'events',       label: 'Recent Events',  cards: RECENT_EVENTS_CARDS },
  { key: 'publications', label: 'Publications',    cards: PUBLICATIONS_CARDS  },
]

/* Material "arrow_outward" (↗) icon */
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

function UpdateCard({ card }) {
  const isPlaceholder = card.link === '#'
  const CardLink = isPlaceholder ? 'a' : Link
  const linkProps = isPlaceholder ? { href: '#' } : { to: card.link }

  return (
    <article className="ru__card">
      <div className="ru__card-content">
        <span className="ru__date">{card.date}</span>
        <p className="ru__card-heading">{card.heading}</p>
      </div>

      <CardLink className="ru__learn-more" {...linkProps}>
        <span>Learn More</span>
        <ArrowOutward className="ru__learn-arrow" />
      </CardLink>
    </article>
  )
}

function RecentUpdatesSection() {
  const [active, setActive] = useState(0)
  const activeCards = CATEGORIES[active].cards

  return (
    <section className="ru">
      <div className="ru__inner container">

        {/* ---- Header ---- */}
        <header className="ru__header">
          <div className="ru__text">
            <TextAnimate as="h2" className="ru__heading">
              Updates & Knowledge Base
            </TextAnimate>
            <TextAnimate as="p" className="ru__subtext" delay={0.1}>
              Stay updated with the latest insights, achievements, and research
              milestones advancing data-driven solutions for urban systems,
              mobility, and sustainable cities.
            </TextAnimate>
          </div>

          <Link className="ru__view-all" to="/recent-updates">
            <span>View All</span>
            <ArrowOutward className="ru__view-all-icon" />
          </Link>
        </header>

        {/* ---- Main: nav + cards ---- */}
        <Reveal as="div" className="ru__main" delay={0.1}>
          <nav className="ru__nav" aria-label="Update categories">
            <div className="ru__nav-links" role="tablist">
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={`ru__nav-link${active === i ? ' ru__nav-link--active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="ru__cards">
            {activeCards.map((card) => (
              <UpdateCard key={card.id} card={card} />
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default RecentUpdatesSection
