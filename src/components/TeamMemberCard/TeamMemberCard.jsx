import Reveal from '../Reveal/Reveal.jsx'
import './TeamMemberCard.css'

/* First-letter initials (skips a leading "Prof." honorific) — used for
   the placeholder when a member has no photo yet. */
function initials(name) {
  const parts = name.replace(/^Prof\.\s*/i, '').trim().split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

/**
 * A single team member card: square image (or initials placeholder) on
 * top, name + role below. Fully data-driven — no per-member markup.
 */
function TeamMemberCard({ name, role, image, index = 0 }) {
  const colonIdx = role.indexOf(' : ')
  const label = colonIdx !== -1 ? role.slice(0, colonIdx) : null
  const value = colonIdx !== -1 ? role.slice(colonIdx + 3) : role

  return (
    <Reveal className="teamCardReveal" delay={(index % 4) * 0.06}>
      <article className="teamCard">
        <div className="teamCard__media">
          {image ? (
            <img
              className="teamCard__img"
              src={image}
              alt={name}
              loading="lazy"
            />
          ) : (
            <div className="teamCard__placeholder" aria-hidden="true">
              {initials(name)}
            </div>
          )}
        </div>

        <div className="teamCard__content">
          <h3 className="teamCard__name">{name}</h3>
          {label ? (
            <div className="teamCard__role-block">
              <span className="teamCard__role-label">{label}</span>
              <p className="teamCard__role">{value}</p>
            </div>
          ) : (
            <p className="teamCard__role">{value}</p>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default TeamMemberCard
