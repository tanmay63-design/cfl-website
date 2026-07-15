import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import france1 from '../assets/france_1.jpg'
import france2 from '../assets/france_2.jpg'

function WCTR2026() {
  return (
    <ArticleLayout
      date="09 July 2026"
      heading="City Future Lab Presents Seven Research Papers at WCTR 2026"
    >

      <p className="article__paragraph">
        Researchers from the (CFL) City Future Lab, Department of Architecture
        and Regional Planning, IIT Kharagpur, are proud to be presenting seven
        papers at the 17th World Conference on Transport Research Society
        (WCTRS) (WCTR 2026) in Toulouse, France.
      </p>

      <figure className="article__figure">
        <img
          src={france1}
          alt="CFL researchers at WCTR 2026, Toulouse, France"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        Our research reflects the breadth of work being carried out at the lab,
        spanning:
      </p>

      <ul className="article__list">
        <li>Transit-Oriented Development (TOD)</li>
        <li>Public transport planning and bus operations</li>
        <li>Freight transportation and urban logistics</li>
        <li>Traffic safety and crash analytics</li>
        <li>Activity-based travel demand modelling</li>
        <li>AI and machine learning applications in transportation</li>
        <li>Digital twins and simulation for urban mobility</li>
      </ul>

      <p className="article__paragraph">
        Together, these studies contribute to advancing safer, smarter, and
        more sustainable transport systems through data-driven and
        interdisciplinary research.
      </p>

      <figure className="article__figure">
        <img
          src={france2}
          alt="CFL team at the conference venue, Toulouse"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We are grateful to Prof. Debapratim Pandit, Head, Department of
        Architecture and Regional Planning, IIT Kharagpur, for his leadership
        and continued mentorship in fostering impactful transport research.
      </p>

      <p className="article__paragraph">
        With the conference still underway, we look forward to engaging with
        researchers, practitioners, and policymakers from around the world,
        exchanging ideas, and exploring opportunities for future collaborations.
      </p>

    </ArticleLayout>
  )
}

export default WCTR2026
