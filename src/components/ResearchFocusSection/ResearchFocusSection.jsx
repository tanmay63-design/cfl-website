import advancedTransportation from '../../assets/Advanced Transportation.jpg'
import urbanInformatics from '../../assets/Urban Informatics.webp'
import urbanUtilities from '../../assets/Urban Utilities.webp'
import productDevelopment from '../../assets/Product Development.webp'
import { Link } from 'react-router-dom'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './ResearchFocusSection.css'

/* ---------------------------------------------------------------------
   Card data. Order matters: the CSS uses :nth-child(odd/even) to assign
   the two gradient variants and description sizes (cards 1 & 3 vs 2 & 4).
   `image` paths are plain imports so they can be swapped (e.g. PNG -> JPG)
   in one place. `link` is a placeholder until the inner pages exist.
   --------------------------------------------------------------------- */
const CARDS = [
  {
    id: 'advanced-transportation',
    title: 'Advanced Transportation planning',
    description:
      'Land-Use Transportation modelling, Non-motorized transportation, Public transportation, Shared mobility & logistics',
    image: advancedTransportation,
    link: '#',
  },
  {
    id: 'urban-informatics',
    title: 'Urban Informatics',
    description:
      'Advanced spatial analytics, Database development, Big data analytics, Simulator development, Internet of things',
    image: urbanInformatics,
    link: '#',
  },
  {
    id: 'urban-utilities',
    title: 'Urban Utilities & Services planning',
    description:
      'Sanitation and drainage,\nMunicipal solid waste management and more',
    image: urbanUtilities,
    link: '#',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    description:
      'Developing intelligent software, hardware, and connected systems for smarter urban environments.',
    image: productDevelopment,
    link: '#',
  },
]

/* Material "arrow_outward" (↗). Points top-right; rotates to → on hover. */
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

function ResearchFocusSection() {
  return (
    <section className="research">
      <div className="research__inner container">
        {/* ---- Header (unchanged) ---- */}
        <header className="research__header">
          <div className="research__text">
            <TextAnimate as="h2" className="research__heading">
              Key Areas of Research Focus
            </TextAnimate>
            <TextAnimate as="p" className="research__subtext" delay={0.1}>
              Discover the diverse research areas where architecture,
              engineering, AI, and urban science come together to shape smarter,
              more sustainable, and resilient cities.
            </TextAnimate>
          </div>

          <Link className="research__button" to="/research-areas">
            <span>Learn More</span>
            <ArrowOutward className="research__button-icon" />
          </Link>
        </header>

        {/* ---- 4-card grid ---- */}
        <div className="researchCardsGrid">
          {CARDS.map((card, index) => (
            <Reveal
              as="a"
              key={card.id}
              className={`researchCard researchCard--${card.id}`}
              href={card.link}
              delay={index * 0.08}
            >
              <span
                className="researchCardImage"
                style={{ backgroundImage: `url(${card.image})` }}
                aria-hidden="true"
              />
              <span className="researchCardOverlay" aria-hidden="true" />

              <div className="researchCardContent">
                <div className="researchCardTitleRow">
                  <h3 className="researchCardTitle">{card.title}</h3>
                  <ArrowOutward className="researchCardArrow" />
                </div>
                <p className="researchCardDesc">{card.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ResearchFocusSection
