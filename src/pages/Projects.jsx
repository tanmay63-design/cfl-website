import Header from '../components/Header/Header.jsx'
import ProjectListSection from '../components/ProjectListSection/ProjectListSection.jsx'
import FooterSection from '../components/FooterSection/FooterSection.jsx'
import './Projects.css'

/**
 * Projects page — page title block followed by the bordered project list.
 * Sections stack in normal document flow inside the page background
 * (#F8F5EF); the footer follows naturally after the long list.
 */
function Projects() {
  return (
    <div className="page">
      <Header />
      <main className="projectsPage">
        <div className="projectsPage__inner container">
          <header className="projectsPage__title-block">
            <h1 className="projectsPage__title">Our Projects</h1>
            <p className="projectsPage__subtitle">
              Explore our interdisciplinary projects focused on data-driven
              solutions for real-world challenges in urban systems, mobility,
              and society
            </p>
          </header>

          <ProjectListSection />
        </div>
      </main>
      <FooterSection />
    </div>
  )
}

export default Projects
