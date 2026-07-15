import { Link } from 'react-router-dom'
import './UpdateCard.css'

function ArrowOutward({ className }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

function UpdateCard({ update }) {
  const to = update.link || `/recent-updates/${update.slug}`

  return (
    <Link to={to} className="update-card">
      <div className="update-card__top">
        <time className="update-card__date" dateTime={update.dateTime || undefined}>
          {update.date}
        </time>
        <p className="update-card__title">{update.title}</p>
      </div>

      <span className="update-card__learn-more">
        <span>Learn More</span>
        <ArrowOutward className="update-card__arrow" />
      </span>
    </Link>
  )
}

export default UpdateCard
