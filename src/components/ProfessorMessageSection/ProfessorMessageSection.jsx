import professor from '../../assets/professor.webp'
import './ProfessorMessageSection.css'

/* Editable content — swap these later. */
const CONTENT = {
  heading: 'Message from Professor',
  quote:
    '“ This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text. This is sample text.',
  name: '~ Prof. Debapratim Pandit',
  buttonLabel: 'Learn More',
  buttonLink: '#professor',
}

/* Material "arrow_outward" (↗). Points top-right by default. */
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

/* Double quotation mark icon (similar to Material format_quote). */
function QuoteIcon({ className }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
    </svg>
  )
}

function ProfessorMessageSection() {
  return (
    <section className="profmsg">
      <div className="profmsg__inner">
        <img
          className="profmsg__image"
          src={professor}
          alt="Prof. Debapratim Pandit"
        />

        <div className="profmsg__content">
          <h2 className="profmsg__heading">{CONTENT.heading}</h2>

          <blockquote className="profmsg__card">
            <QuoteIcon className="profmsg__quote-icon" />
            <p className="profmsg__quote">{CONTENT.quote}</p>
            <cite className="profmsg__name">{CONTENT.name}</cite>
          </blockquote>

          <a className="profmsg__button" href={CONTENT.buttonLink}>
            <span>{CONTENT.buttonLabel}</span>
            <ArrowOutward className="profmsg__button-icon" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProfessorMessageSection
