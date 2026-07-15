import Header from '../components/Header/Header.jsx'
import TeamSection from '../components/TeamSection/TeamSection.jsx'
import FooterSection from '../components/FooterSection/FooterSection.jsx'
import './TeamMembers.css'

/**
 * Team Members page — heading block followed by the team category
 * sections. Everything stacks in normal document flow inside the page
 * background (#F8F5EF); the footer follows the content naturally.
 */
function TeamMembers() {
  return (
    <div className="page">
      <Header />
      <main className="teamPage">
        <div className="teamPage__inner container">
          <header className="teamPage__title-block">
            <h1 className="teamPage__title">Our Team Members</h1>
            <p className="teamPage__subtitle">
              Meet the interdisciplinary team of researchers, engineers,
              designers, and innovators driving impactful research and
              developing solutions for smarter, more sustainable cities.
            </p>
          </header>

          <TeamSection />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}

export default TeamMembers
