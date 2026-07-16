import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import rise1 from '../assets/rise_1.webp'
import rise2 from '../assets/rise_2.webp'

function RiseConclave2025() {
  return (
    <ArticleLayout
      date="19 January 2026"
      heading="City Future Lab Showcases Urban Mobility Innovations at RISE Conclave 2025"
    >
      <p className="article__paragraph">
        The City Future Lab was delighted to participate in the{' '}
        <strong>
          Forging Futures: IIT Kharagpur Annual Impact RISE Conclave
        </strong>
        , held at the <strong>IIT Kharagpur Research Park</strong>, Kolkata on
        17th and 18th January 2025 — a platform converging innovation,
        technology, and sustainable impact, under the guidance of{' '}
        <strong>Debapratim Pandit</strong>.
      </p>

      <p className="article__paragraph">
        At the conclave, the CFL team showcased two innovative projects focusing
        on intelligent urban mobility and sustainable transport systems:
      </p>

      <p className="article__paragraph">
        <strong>PUBBS Transit</strong> — An Intelligent Urban Bus Transit
        Dispatch, Control and Surveillance System Using Artificial Intelligence
        and User Perception
        <br />
        Presented by <strong>Sneha Sahni</strong> and{' '}
        <strong>Jayesh Dubey</strong>
      </p>

      <figure className="article__figure">
        <img
          src={rise1}
          alt="PUBBS Transit presentation at RISE Conclave 2025, IIT Kharagpur Research Park"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        <strong>PUBBS e²</strong> — Indigenous, Fully Automated Smart E-bike
        Sharing Ecosystem
        <br />
        Presented by <strong>Elvin Roy</strong> and{' '}
        <strong>Shubhojit Nayak</strong>
      </p>

      <figure className="article__figure">
        <img
          src={rise2}
          alt="PUBBS e² Smart E-bike Sharing Ecosystem at RISE Conclave 2025"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We thank the organizers for this exceptional opportunity to engage with
        leaders from academia, industry, government, and social innovation
        sectors. Looking forward to continued collaboration and real-world
        impact.
      </p>

      <p className="article__paragraph">
        Congratulations to all the presenters for representing the lab and
        contributing to impactful discussions on future cities.
      </p>
    </ArticleLayout>
  )
}

export default RiseConclave2025
