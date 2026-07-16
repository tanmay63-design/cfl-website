import projectImage1 from '../../assets/CFL_Project_1.webp'
import projectImage2 from '../../assets/CFL_Project_2.webp'
import projectImage3 from '../../assets/CFL_Project_3.webp'
import { Link } from 'react-router-dom'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './ProjectsSection.css'

/* ---------------------------------------------------------------------
   Project data — 3 rows for now. Replace title / description / link
   per project later; the UI is fully data-driven.
   --------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 1,
    title: 'Pubbs Bicycle',
    description:
      'Pubbs Bicycle is a smart bicycle-sharing solution combining connected locks, a user app, and operator tools to enable accessible, efficient, and sustainable campus mobility services.',
    image: projectImage1,
  },
  {
    id: 2,
    title: 'Pubbs Transit',
    description:
      'Pubbs Transit is an integrated bus planning and operations platform that helps operators design routes, optimize schedules, dispatch fleets, monitor services, and respond to disruptions.',
    image: projectImage2,
  },
  {
    id: 3,
    title: 'Pubbs Transit Campus',
    description:
      'Pubbs Campus is an integrated campus mobility platform connecting students, conductors, and operators through digital ticketing, real-time fleet management, and data-driven transportation operations',
    image: projectImage3,
  },
].map((project) => ({ ...project, link: '#' }))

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

function ProjectRow({ project }) {
  return (
    <article className="projects__row">
      <Reveal
        as="img"
        className="projects__image"
        src={project.image}
        alt={project.title}
      />

      <Reveal as="div" className="projects__content" delay={0.1}>
        <div className="projects__title-col">
          <h3 className="projects__title">{project.title}</h3>
        </div>

        <div className="projects__desc-col">
          <p className="projects__desc">{project.description}</p>

          <a className="projects__learn-more" href={project.link}>
            <span>Learn More</span>
            <ArrowOutward className="projects__learn-arrow" />
          </a>
        </div>
      </Reveal>
    </article>
  )
}

function ProjectsSection() {
  return (
    <section className="projects">
      <div className="projects__inner container">
        {/* ---- Header ---- */}
        <header className="projects__header">
          <TextAnimate as="h2" className="projects__heading">
            Our Projects
          </TextAnimate>
          <TextAnimate as="p" className="projects__subtext" delay={0.1}>
            Explore our interdisciplinary projects focused on data-driven
            solutions for real-world challenges in urban systems, mobility, and
            society
          </TextAnimate>
        </header>

        {/* ---- Project list (rows separated by 1px dividers) ---- */}
        <div className="projects__list">
          {PROJECTS.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>

        {/* ---- Bottom button ---- */}
        <div className="projects__footer">
          <Link className="projects__button" to="/projects">
            <span>Explore All Projects</span>
            <ArrowOutward className="projects__button-icon" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
