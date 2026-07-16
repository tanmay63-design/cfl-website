import heroImage from '../../assets/Hero section image.webp'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './Hero.css'

/**
 * Hero section: eyebrow + main heading + subtext, followed by a
 * full-width editorial image. Built as a clean responsive column.
 */
function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <div className="hero__text">
          <TextAnimate as="p" className="hero__eyebrow">
            Welcome to
          </TextAnimate>
          <TextAnimate as="h1" by="text" className="hero__heading">
            City Future Lab
          </TextAnimate>
          <TextAnimate as="p" className="hero__subtext" delay={0.1}>
            An interdisciplinary research lab transforming urban engineering, AI,
            & technology into human-centered solutions for smarter, more
            sustainable, & resilient cities of tomorrow.
          </TextAnimate>
        </div>

        <Reveal as="figure" className="hero__media" delay={0.2}>
          <img
            src={heroImage}
            alt="City Future Lab — aerial view of a modern, sustainable city"
            className="hero__image"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
