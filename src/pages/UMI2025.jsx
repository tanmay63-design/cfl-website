import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import umi1 from '../assets/UMI_1.webp'
import umi2 from '../assets/UMI_2.webp'
import umi3 from '../assets/UMI_3.webp'

function UMI2025() {
  return (
    <ArticleLayout
      date="28 November 2025"
      heading="City Future Lab Researchers Present at Urban Mobility India Conference 2025"
    >
      <p className="article__paragraph">
        We are proud to share that 3 students from the City Future Lab have
        presented their research work at the{' '}
        <strong>
          18th Urban Mobility India Conference cum Exhibition 2025
        </strong>
        , organised by the Ministry of Housing and Urban Affairs and Institute
        of Urban Transport (India), held in Gurugram during 7–9 November 2025,
        under the guidance of <strong>Prof. Debapratim Pandit</strong>.
      </p>

      <figure className="article__figure">
        <img
          src={umi1}
          alt="City Future Lab at Urban Mobility India Conference 2025, Gurugram"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        The works presented include:
      </p>

      <p className="article__paragraph">
        <strong>1.</strong> The research work of PhD scholar{' '}
        <strong>Bala Eswari Macha</strong> — Property, Planning, and Profit:
        The Interplay of Land Assembly, Floor Area Ratio, and Markets in
        India's Transit-Oriented Development.
      </p>

      <figure className="article__figure">
        <img
          src={umi2}
          alt="Bala Eswari Macha presenting at Urban Mobility India Conference 2025"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        The research carried by 2 masters students during their summer
        internship at City Future Lab, along with other team members of an
        ongoing bus demand forecasting project:
      </p>

      <p className="article__paragraph">
        <strong>2.</strong> Presented by <strong>Aditi Gupta</strong> —
        Advanced Computational Approaches for Cost-Effective Urban Bus Service
        Planning. Co-authored by <strong>Krati Sharma</strong> &amp;{' '}
        <strong>Sneha Sahni</strong>
      </p>

      <p className="article__paragraph">
        <strong>3.</strong> Presented by <strong>Sneha Sahni</strong> —
        Automation Protocol for Urban Transit Operation Using Machine Learning:
        A Short-Term Demand Forecasting. Co-authored by{' '}
        <strong>Krati Sharma</strong>, <strong>Aditi Gupta</strong>,{' '}
        <strong>Jayesh Dubey</strong>
      </p>

      <figure className="article__figure">
        <img
          src={umi3}
          alt="Aditi Gupta and Sneha Sahni presenting at Urban Mobility India Conference 2025"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We congratulate all the presenters and authors for their impactful
        contributions to urban transportation research. We look forward to more
        such milestones and continued excellence from our team.
      </p>
    </ArticleLayout>
  )
}

export default UMI2025
