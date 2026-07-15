import Header from '../components/Header/Header.jsx'
import Hero from '../components/Hero/Hero.jsx'
import AboutSection from '../components/AboutSection/AboutSection.jsx'
import ResearchFocusSection from '../components/ResearchFocusSection/ResearchFocusSection.jsx'
import ProjectsSection from '../components/ProjectsSection/ProjectsSection.jsx'
import NumbersSection from '../components/NumbersSection/NumbersSection.jsx'
import RecentUpdatesSection from '../components/RecentUpdatesSection/RecentUpdatesSection.jsx'
import FooterSection from '../components/FooterSection/FooterSection.jsx'

/**
 * Home page — composes the City Future Lab homepage sections.
 * Sections stack vertically inside the page background (#F8F5EF).
 */
function Home() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ResearchFocusSection />
        <ProjectsSection />
        <NumbersSection />
        <RecentUpdatesSection />
      </main>
      <FooterSection />
    </div>
  )
}

export default Home
