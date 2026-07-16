import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import ctrg from '../assets/ctrg.webp'
import firstPhoto from '../assets/first_photo.webp'
import secondPhoto from '../assets/second_photo.webp'

function CTRG2025() {
  return (
    <ArticleLayout
      date="31 December 2025"
      heading="City Future Lab Presents Research at CTRG 2025 Conference"
    >
      <p className="article__paragraph">
        Our City Future Lab at the{' '}
        <strong>
          8th Conference of the Transportation Research Group of India
          (CTRG-2025)
        </strong>{' '}
        by Transportation Research Group of India (TRG), held at IIT Guwahati
        during 17–20 December 2025, under the guidance of{' '}
        <strong>Prof. Debapratim Pandit</strong>.
      </p>

      <figure className="article__figure">
        <img
          src={ctrg}
          alt="City Future Lab at CTRG 2025, IIT Guwahati"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        Papers presented include:
      </p>

      <p className="article__paragraph">
        <strong>Doctoral Research Symposium:</strong>
      </p>

      <ul className="article__list">
        <li>
          A Dynamic Modelling Framework Incorporating Household Vehicle
          Availability in Mode Choice —{' '}
          <strong>Dr. Suchismita Nayak</strong>
        </li>
      </ul>

      <p className="article__paragraph">
        <strong>Poster Presentations:</strong>
      </p>

      <ul className="article__list">
        <li>
          A Route-Segment Based Approach for Determining Bicycle Level of
          Service (BLOS) Criteria for Transit Access Trips in Mixed Traffic
          Conditions — <strong>Niyatha Balan</strong>
        </li>
      </ul>

      <figure className="article__figure">
        <img
          src={firstPhoto}
          alt="CTRG 2025 poster presentation — Niyatha Balan"
          className="article__image"
        />
      </figure>

      <ul className="article__list">
        <li>
          Who's ready for MaaS? Exploring the Diversity in Adoption Intentions
          in Kochi, India — <strong>Salimah Hasnah</strong>
        </li>
        <li>
          Transit-Oriented Development Measures in Indian Metropolitan Cities:
          An Assessment of Land, Finance, and Policy Frameworks —{' '}
          <strong>Bala Eswari Macha</strong>
        </li>
      </ul>

      <figure className="article__figure">
        <img
          src={secondPhoto}
          alt="CTRG 2025 poster presentations — Salimah Hasnah and Bala Eswari Macha"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We thank the CTRG organisers for providing an opportunity to interact
        with fellow researchers.
      </p>

      <p className="article__paragraph">
        Congratulations and best wishes to all the presenters from the CFL Lab
        team. We look forward to achieving more milestones.
      </p>
    </ArticleLayout>
  )
}

export default CTRG2025
