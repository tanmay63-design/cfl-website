import Header from '../components/Header/Header.jsx'
import ResearchAreaDetailSection from '../components/ResearchAreaDetailSection/ResearchAreaDetailSection.jsx'
import FooterSection from '../components/FooterSection/FooterSection.jsx'
import './ResearchAreas.css'

/**
 * Research Areas page — heading block followed by alternating
 * image/text detail sections. Everything stacks in normal document
 * flow inside the page background (#F8F5EF); the footer follows the
 * content naturally.
 */
function ResearchAreas() {
  return (
    <div className="page">
      <Header />
      <main className="researchAreasPage">
        <div className="researchAreasPage__inner container">
          <header className="researchAreasPage__title-block">
            <h1 className="researchAreasPage__title">Research Areas</h1>
            <p className="researchAreasPage__subtitle">
              Discover the diverse research areas where architecture,
              engineering, AI, and urban science come together to shape smarter,
              more sustainable, and resilient cities.
            </p>
          </header>

          <ResearchAreaDetailSection />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}

export default ResearchAreas
