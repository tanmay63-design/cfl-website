import aboutImage from '../../assets/About Section Image.webp'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './AboutSection.css'

/**
 * About section: text column on the left, image on the right (desktop /
 * laptop). On tablet and phone it stacks to a single column with the
 * text first and the image second. Pure flow layout — no absolute
 * positioning.
 */
function AboutSection() {
  return (
    <section className="about">
      <div className="about__inner container">
        <div className="about__text">
          <TextAnimate as="h2" className="about__heading">
            About Us
          </TextAnimate>
          <TextAnimate as="p" by="text" className="about__paragraph">
            City Future Lab is an interdisciplinary research group at IIT
            Kharagpur led by{' '}
            <span className="about__name">Prof. Debapratim Pandit</span>.
            Bringing together experts
            across architecture, engineering, AI, GIS, embedded systems, product
            design, and software, we transform research into deployable
            technologies that create smarter, more sustainable, and
            human-centered cities.
          </TextAnimate>
        </div>

        <Reveal as="figure" className="about__media">
          <img
            src={aboutImage}
            alt="City Future Lab researchers collaborating"
            className="about__image"
          />
        </Reveal>
      </div>
    </section>
  )
}

export default AboutSection
