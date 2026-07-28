import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import COEUPDHeader from '../components/COEUPDHeader/COEUPDHeader.jsx'
import TextAnimate from '../components/TextAnimate/TextAnimate.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import banner1 from '../assets/banner_1.jpg'
import banner2 from '../assets/banner_2.jpg'
import banner3 from '../assets/banner_3.jpg'
import courseImage1 from '../assets/card1pic.png'
import courseImage2 from '../assets/course_card2.jpg'
import trainingImage1 from '../assets/card2pic-new.jpg'
import trainingImage2 from '../assets/training_card_2.jpg'
import gallery1 from '../assets/gallary_1.jpg'
import gallery2 from '../assets/gallary_2.jpg'
import gallery3 from '../assets/gallary_3.jpg'
import gallery4 from '../assets/gallary_4.jpg'
import gallery5 from '../assets/gallary_5.jpg'
import gallery6 from '../assets/gallary_6.jpg'
import coeupdLogo from '../assets/COE_UPD_Logo.png'
import './COEUPD.css'

/* Open external (http) links in a new tab; leave in-page anchors alone. */
function externalProps(href) {
  return href && /^https?:\/\//.test(href)
    ? { target: '_blank', rel: 'noreferrer' }
    : {}
}

/* ---- Icons ---- */
function ArrowOutward({ className }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
    </svg>
  )
}

function ChevronLeft() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
    </svg>
  )
}

/* ---- Data ---- */
const SLIDES = [banner1, banner2, banner3]

/* Partner logos — all images in src/assets/logos, bundled at build time. */
const PARTNER_LOGOS = Object.entries(
  import.meta.glob('../assets/logos/*.{png,jpg,jpeg,svg}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

const COURSES = [
  {
    id: 'urban-renaissance',
    title: 'Urban Renaissance Tech Program for Urban Managers',
    description:
      'A credit based certificate course for Urban Managers Conducted at IIT Kharagpur',
    image: courseImage1,
    links: [
      {
        label: 'Brochure',
        href: 'https://coeupd.iitkgp.ac.in/assets/pdf/URTP-COURSE.pdf',
      },
    ],
  },
  {
    id: 'specialized-elective',
    title: 'Specialized Elective Course',
    description:
      'A credit based certificate course for Urban Managers Conducted at IIT Kharagpur',
    image: courseImage2,
    links: [{ label: 'Brochure', href: '#' }],
  },
]

const UPCOMING_EVENTS = [
  {
    id: 'urban-renaissance-event',
    title: 'Urban Renaissance Tech Programme for Urban Managers',
    subtext: 'A credit based certificate course for Urban Managers',
    date: 'AUGUST – OCTOBER, 2026',
    links: [
      {
        label: 'Brochure',
        href: 'https://coeupd.iitkgp.ac.in/assets/pdf/URTP-BROCHURE-MAY-OCTOBER.pdf',
      },
      {
        label: 'Discover More',
        href: 'https://coeupd.iitkgp.ac.in/courses.html#course11upcoming',
      },
    ],
  },
]

const TRAINING_PROGRAMS = [
  {
    id: 'green-residential',
    title: 'ONE-DAY AWARENESS ON GREEN RESIDENTIAL BUILDING TRAINING PROGRAM',
    description:
      'Training for Trainers (ToT) Faculty and Students Conducted at IIT Kharagpur',
    image: trainingImage1,
    links: [
      {
        label: 'Brochure',
        href: 'https://coeupd.iitkgp.ac.in/assets/pdf/GREEN-BUILDINGS.pdf',
      },
    ],
  },
  {
    id: 'water-pollution',
    title:
      'WATER POLLUTION AND WASTEWATER MANAGEMENT FOR PERI-URBAN AREAS-1 AND 2',
    description: 'For Government Officials Conducted at IIT Kharagpur',
    image: trainingImage2,
    links: [{ label: 'Brochure', href: '#' }],
  },
]

const PROJECTS = [
  {
    id: 1,
    title:
      'Preparation of Perspective Plan, Master Plan, Infrastructure Development Plan, and Zonal Development Plan for Extended Planning Area of VMRDA',
    status: 'ON GOING',
    link: 'https://coeupd.iitkgp.ac.in/project1-vmrda.html',
  },
  {
    id: 2,
    title: 'Street Vending – PM SVANidhi',
    status: 'ON GOING',
    link: 'https://coeupd.iitkgp.ac.in/project-pm-svnidhi.html',
  },
  {
    id: 3,
    title: 'Independent Review & Monitoring For AMRUT 2.0 Projects in West Bengal',
    status: 'ON GOING',
    link: 'https://coeupd.iitkgp.ac.in/amrut-2.0-west-bengal.html',
  },
]

const CONTACT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeytKsb8ACtTC6UQhClYtLtf4W20oqQ-93p9unQaiI8OHWAZQ/viewform'

/* Footer quick links, laid out in two columns to mirror the live site. */
const FOOTER_LINKS_A = [
  { label: 'Home', href: '/coeupd', internal: true },
  { label: 'Vision and Mission', href: 'https://coeupd.iitkgp.ac.in/about.html#vision' },
  { label: 'About IIT Kharagpur', href: 'https://www.iitkgp.ac.in/about-iitkgp' },
  { label: "Advisor's Message", href: 'https://coeupd.iitkgp.ac.in/about.html#advisors-message-id' },
  { label: "Chairperson's Message", href: 'https://coeupd.iitkgp.ac.in/about.html#chairperson-message-id' },
  { label: "Team's Message", href: 'https://coeupd.iitkgp.ac.in/about.html' },
]

const FOOTER_LINKS_B = [
  { label: 'Our People', href: '/coeupd/our-people', internal: true },
  { label: 'Projects', href: 'https://coeupd.iitkgp.ac.in/projects.html' },
  { label: 'News & Events', href: 'https://coeupd.iitkgp.ac.in/news-events.html' },
  { label: 'Facilities', href: 'https://coeupd.iitkgp.ac.in/facilities.html' },
  { label: 'Contact Us', href: CONTACT_FORM_URL },
  { label: 'About Us', href: 'https://coeupd.iitkgp.ac.in/about.html' },
]

/* White line-style social icons for the dark footer. */
function InstagramIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h-2.5A4 4 0 0 0 8.5 7v2.5H6V13h2.5v8H12v-8h2.6l.4-3.5H12V7a1 1 0 0 1 1-1h2z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17" />
      <path d="M8 7.5v.01" />
      <path d="M12 17v-3.5a2 2 0 0 1 4 0V17" />
      <path d="M12 13.5V10.5" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
      <path d="M10.5 9.2l4.2 2.8-4.2 2.8z" fill="currentColor" stroke="none" />
    </svg>
  )
}

const FOOTER_SOCIALS = [
  { name: 'Instagram', Icon: InstagramIcon, href: '#' },
  { name: 'Facebook', Icon: FacebookIcon, href: '#' },
  { name: 'LinkedIn', Icon: LinkedInIcon, href: '#' },
  { name: 'YouTube', Icon: YouTubeIcon, href: '#' },
]

/* ---- Hero ---- */
function COEUPDHero() {
  return (
    <section className="cu-hero">
      <div className="cu-hero__inner container">
        <div className="cu-hero__text">
          <div className="cu-hero__headgroup">
            <TextAnimate as="p" className="cu-hero__eyebrow">
              Welcome to
            </TextAnimate>
            <div className="cu-hero__titlerow">
              <TextAnimate as="h1" by="text" className="cu-hero__heading">
                COE-UPD
              </TextAnimate>
              <TextAnimate as="p" className="cu-hero__fullform" delay={0.05}>
                (CENTRE OF EXCELLENCE IN URBAN PLANNING & DESIGN)
              </TextAnimate>
            </div>
          </div>

          <div className="cu-hero__lead">
            <TextAnimate as="p" className="cu-hero__subtext" delay={0.1}>
              We are committed to promoting leadership, innovation, and collaboration
              in urban planning and design. Through our Centres of Excellence, we
              advance research, build capacity, and connect academia, industry, and
              government to address emerging urban challenges.
            </TextAnimate>
            <Reveal delay={0.2}>
              <a
                className="cu-hero__cta"
                href="https://coeupd.iitkgp.ac.in/about.html"
                target="_blank"
                rel="noreferrer"
              >
                <span>About Us</span>
                <ArrowOutward className="cu-hero__cta-arrow" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="cu-carousel-wrapper" delay={0.2}>
          <ImageCarousel />
        </Reveal>
      </div>
    </section>
  )
}

/* ---- Carousel ---- */
function ImageCarousel() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length)

  /* Auto-advance every 3s, looping. Resets the timer whenever the slide
     changes (e.g. after a manual arrow/dot click). */
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length)
    }, 3000)
    return () => clearInterval(id)
  }, [current])

  return (
    <figure className="cu-carousel" aria-label="COEUPD image gallery">
      <div
        className="cu-carousel__track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {SLIDES.map((src, i) => (
          <div key={i} className="cu-carousel__slide">
            <img
              src={src}
              alt={`COEUPD campus view ${i + 1}`}
              className="cu-carousel__img"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="cu-carousel__btn cu-carousel__btn--prev"
        onClick={prev}
        aria-label="Previous image"
      >
        <ChevronLeft />
      </button>

      <button
        type="button"
        className="cu-carousel__btn cu-carousel__btn--next"
        onClick={next}
        aria-label="Next image"
      >
        <ChevronRight />
      </button>

      <div className="cu-carousel__dots" role="tablist">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            className={`cu-carousel__dot${i === current ? ' cu-carousel__dot--active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </figure>
  )
}

/* ---- Announcement strip (full-bleed marquee, right → left) ---- */
const STRIP_TEXT = 'URBAN RENAISSANCE TECH PROGRAMME PHASE II (AUGUST – OCTOBER, 2026)'
/* 2 sets of 4 copies → a -50% shift loops seamlessly and stays filled on
   ultra-wide screens. */
const STRIP_COPIES = 8

function StripMarquee() {
  return (
    <section className="cu-strip" aria-label="Announcement">
      <div className="cu-strip__track">
        {Array.from({ length: STRIP_COPIES }).map((_, i) => (
          <span key={i} className="cu-strip__item" aria-hidden={i !== 0}>
            {STRIP_TEXT}
          </span>
        ))}
      </div>
    </section>
  )
}

/* ---- Course / Training image card (shared) ---- */
function CourseCard({ item, delay }) {
  return (
    <Reveal as="article" className="cu-course-card" delay={delay}>
      <span
        className="cu-course-card__image"
        style={{ backgroundImage: `url(${item.image})` }}
        aria-hidden="true"
      />
      <span className="cu-course-card__overlay" aria-hidden="true" />

      <div className="cu-course-card__content">
        <h3 className="cu-course-card__title">{item.title}</h3>
        <p className="cu-course-card__desc">{item.description}</p>

        <div className="cu-course-card__links">
          {item.links.map((link) => (
            <a
              key={link.label}
              className="cu-course-card__link"
              href={link.href}
              {...externalProps(link.href)}
            >
              <span>{link.label}</span>
              <ArrowOutward className="cu-course-card__link-arrow" />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

/* ---- Courses ---- */
function CoursesSection() {
  return (
    <section className="cu-courses">
      <div className="cu-courses__inner container">
        <header className="cu-courses__header">
          <TextAnimate as="h2" className="cu-courses__heading">
            Courses
          </TextAnimate>
          <a
            className="cu-courses__button"
            href="https://coeupd.iitkgp.ac.in/courses.html#course1"
            target="_blank"
            rel="noreferrer"
          >
            <span>More Course Information</span>
            <ArrowOutward />
          </a>
        </header>

        <div className="cu-courses__grid">
          {COURSES.map((course, i) => (
            <CourseCard key={course.id} item={course} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Training Programs ---- */
function TrainingSection() {
  return (
    <section className="cu-courses cu-training">
      <div className="cu-courses__inner container">
        <header className="cu-courses__header">
          <TextAnimate as="h2" className="cu-courses__heading">
            Training Programs
          </TextAnimate>
          <a
            className="cu-courses__button"
            href="https://coeupd.iitkgp.ac.in/courses.html#course2"
            target="_blank"
            rel="noreferrer"
          >
            <span>More Course Information</span>
            <ArrowOutward />
          </a>
        </header>

        <div className="cu-courses__grid">
          {TRAINING_PROGRAMS.map((program, i) => (
            <CourseCard key={program.id} item={program} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Latest Coming Events ---- */
function EventsSection() {
  return (
    <section className="cu-events">
      <div className="cu-events__inner container">
        <TextAnimate as="h2" className="cu-events__heading">
          Latest Coming Events
        </TextAnimate>

        <div className="cu-events__list">
          {UPCOMING_EVENTS.map((event, i) => (
            <Reveal as="article" key={event.id} className="cu-event-card" delay={i * 0.08}>
              <div className="cu-event-card__body">
                <h3 className="cu-event-card__title">{event.title}</h3>
                <p className="cu-event-card__subtext">{event.subtext}</p>
                <p className="cu-event-card__date">{event.date}</p>
              </div>

              <div className="cu-event-card__links">
                {event.links.map((link) => (
                  <a
                    key={link.label}
                    className="cu-event-card__link"
                    href={link.href}
                    {...externalProps(link.href)}
                  >
                    <span>{link.label}</span>
                    <ArrowOutward className="cu-event-card__link-arrow" />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Projects (full-width bordered rows) ---- */
function ProjectsSection() {
  return (
    <section className="cu-events cu-projects" id="projects">
      <div className="cu-events__inner container">
        <TextAnimate as="h2" className="cu-events__heading">
          Our Projects
        </TextAnimate>

        <div className="cu-events__list">
          {PROJECTS.map((project, i) => (
            <Reveal as="article" key={project.id} className="cu-event-card" delay={i * 0.06}>
              <div className="cu-event-card__body">
                <h3 className="cu-event-card__title">{project.title}</h3>
                <p className="cu-event-card__status">
                  <span className="cu-event-card__status-label">Status:</span>
                  <span className="cu-event-card__status-value">{project.status}</span>
                </p>
              </div>

              <div className="cu-event-card__links">
                <a
                  className="cu-event-card__link"
                  href={project.link}
                  {...externalProps(project.link)}
                >
                  <span>View more details</span>
                  <ArrowOutward className="cu-event-card__link-arrow" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Our Partners (full-width marquee) ---- */
function PartnersSection() {
  /* Render the set twice so the -50% translate loops seamlessly. */
  const loop = [...PARTNER_LOGOS, ...PARTNER_LOGOS]

  return (
    <section className="cu-partners">
      <div className="cu-partners__inner container">
        <TextAnimate as="h2" className="cu-partners__heading">
          Our Partners
        </TextAnimate>
      </div>

      <div className="cu-partners__marquee" aria-label="Partner logos">
        <div className="cu-partners__track">
          {loop.map((src, i) => (
            <div key={i} className="cu-partners__item" aria-hidden="true">
              <img src={src} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- Footer ---- */
function FooterLink({ link }) {
  if (link.internal) {
    return (
      <Link className="cu-footer__link" to={link.href}>
        {link.label}
      </Link>
    )
  }
  return (
    <a
      className="cu-footer__link"
      href={link.href}
      {...externalProps(link.href)}
    >
      {link.label}
    </a>
  )
}

export function COEUPDFooter() {
  return (
    <footer className="cu-footer">
      <div className="cu-footer__content container">
        {/* Brand identity */}
        <div className="cu-footer__brand">
          <div className="cu-footer__brand-row">
            <img
              className="cu-footer__logo"
              src={coeupdLogo}
              alt="COE-UPD logo"
              width="88"
              height="88"
            />
            <span className="cu-footer__brand-title">
              CENTRE OF EXCELLENCE IN URBAN PLANNING AND DESIGN
            </span>
            <span className="cu-footer__brand-rule" aria-hidden="true" />
            <span className="cu-footer__brand-inst">IIT KHARAGPUR</span>
          </div>
          <p className="cu-footer__address">
            {'Indian Institute of Technology Kharagpur\nPaschim Medinipur, West Bengal,\nIndia - 721302'}
          </p>
        </div>

        {/* Quick links (two columns) */}
        <nav className="cu-footer__quicklinks" aria-label="COEUPD quick links">
          <h3 className="cu-footer__heading">Quick Links</h3>
          <div className="cu-footer__link-cols">
            <div className="cu-footer__link-col">
              {FOOTER_LINKS_A.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </div>
            <div className="cu-footer__link-col">
              {FOOTER_LINKS_B.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </div>
          </div>
        </nav>

        {/* Socials */}
        <div className="cu-footer__socials">
          {FOOTER_SOCIALS.map(({ name, Icon, href }) => (
            <a
              key={name}
              className="cu-footer__social-link"
              href={href}
              aria-label={name}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ---- Gallery ---- */
const GALLERY_ITEMS = [
  {
    image: gallery1,
    caption: 'Urban Renaissance Tech Program',
    href: 'https://coeupd.iitkgp.ac.in/gallery-urban-tech-programe.html',
  },
  {
    image: gallery2,
    caption: 'Green Building in Residential Sector',
    href: 'https://coeupd.iitkgp.ac.in/gallery-green-building-sector.html',
  },
  {
    image: gallery3,
    caption: 'Contemporary planning tools & techniques- Session I&II',
    href: 'https://coeupd.iitkgp.ac.in/gallery-contemporary-planning-tools-echniques.html',
  },
  {
    image: gallery4,
    caption: 'Water pollution & waste water management for per-urban areas',
    href: 'https://coeupd.iitkgp.ac.in/gallery-water-pollution-waste-water.html',
  },
  {
    image: gallery5,
    caption:
      'Precinct level accessibility audit using spatial audit checklist and simulation based techniques – Woxsen University, Hyderabad',
    href: 'https://coeupd.iitkgp.ac.in/gallery-precinct-level-woxen-hyderadad-accessibility.html',
  },
  {
    image: gallery6,
    caption: 'Awareness on fire safety in urban built environment – Sessions I & II',
    href: 'https://coeupd.iitkgp.ac.in/gallery-awareness-on-fire-safety.html',
  },
]

function GallerySection() {
  return (
    <section className="cu-gallery">
      <div className="cu-gallery__inner container">
        <TextAnimate as="h2" className="cu-gallery__heading">
          View Our Gallery
        </TextAnimate>

        <div className="cu-gallery__grid">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal
              as="a"
              key={i}
              className="cu-gallery__item"
              delay={i * 0.05}
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              <img className="cu-gallery__img" src={item.image} alt={item.caption} />
              <span className="cu-gallery__overlay" aria-hidden="true" />
              <span className="cu-gallery__caption">{item.caption}</span>
            </Reveal>
          ))}
        </div>

        <div className="cu-gallery__footer">
          <a
            className="cu-gallery__btn"
            href="https://coeupd.iitkgp.ac.in/gallery-albums.html"
            target="_blank"
            rel="noreferrer"
          >
            <span>View More</span>
            <ArrowOutward />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---- How to Apply ---- */
function ApplySection() {
  return (
    <section className="cu-apply">
      <div className="cu-apply__inner container">
        {/* Left card */}
        <Reveal as="article" className="cu-apply__card">
          <h2 className="cu-apply__title">Learn more about How to Apply</h2>
          <div className="cu-apply__lines">
            <p className="cu-apply__line">
              Want to learn more?{' '}
              <a
                className="cu-apply__inline-link"
                href="https://docs.google.com/forms/d/e/1FAIpQLSeytKsb8ACtTC6UQhClYtLtf4W20oqQ-93p9unQaiI8OHWAZQ/viewform"
                target="_blank"
                rel="noreferrer"
              >
                Connect with Us
              </a>
            </p>
            <p className="cu-apply__line">
              Have questions?{' '}
              <a className="cu-apply__inline-link" href="#faqs">
                Visit FAQs
              </a>
            </p>
          </div>
        </Reveal>

        {/* Right card */}
        <Reveal as="article" className="cu-apply__card" delay={0.08}>
          <h2 className="cu-apply__title">How to Apply?</h2>
          <div className="cu-apply__blocks">
            <div className="cu-apply__block">
              <p className="cu-apply__block-label">
                For Urban Renaissance Tech Programme for Urban Managers
              </p>
              <p className="cu-apply__follow">Follow the link</p>
              <a
                className="cu-apply__url"
                href="https://urtp.mohua.gov.in/"
                target="_blank"
                rel="noreferrer"
              >
                https://urtp.mohua.gov.in/
              </a>
            </div>

            <div className="cu-apply__block">
              <p className="cu-apply__block-label">For other Training programmes</p>
              <p className="cu-apply__follow">Follow the link</p>
              <a
                className="cu-apply__url"
                href="https://erp.iitkgp.ac.in/CEP/courses.htm"
                target="_blank"
                rel="noreferrer"
              >
                https://erp.iitkgp.ac.in/CEP/courses.htm
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---- Page ---- */
function COEUPD() {
  return (
    <div className="page cu-page">
      <COEUPDHeader />
      <main>
        <COEUPDHero />
        <StripMarquee />
        <CoursesSection />
        <TrainingSection />
        <EventsSection />
        <ProjectsSection />
        <PartnersSection />
        <GallerySection />
        <ApplySection />
      </main>
      <COEUPDFooter />
    </div>
  )
}

export default COEUPD
