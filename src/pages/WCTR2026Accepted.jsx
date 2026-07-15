import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import wct from '../assets/WCT.jpg'

function WCTR2026Accepted() {
  return (
    <ArticleLayout
      date="20 June 2026"
      heading="Seven City Future Lab Papers Accepted for WCTR 2026"
    >
      <figure className="article__figure">
        <img
          src={wct}
          alt="WCTR 2026 — 17th World Conference on Transport Research, Toulouse, France"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        <strong>7 Papers Accepted at WCTR 2026!</strong> — from the City Future
        Lab, IIT Kharagpur. We are incredibly proud to announce that seven
        research papers from our lab have been selected for presentation at the
        prestigious{' '}
        <strong>
          17th World Conference on Transport Research (WCTR 2026) in Toulouse,
          France!
        </strong>
      </p>

      <p className="article__paragraph">
        This milestone reflects our team's commitment to advancing sustainable,
        data-driven, and resilient urban transportation systems.
      </p>

      <p className="article__paragraph">
        Meet our presenting team and their research:
      </p>

      <ul className="article__list">
        <li>
          <strong>Suchismita Nayak</strong> — Enhancing Joint Activity
          Prediction Accuracy: An Application of Activity Sequence Matching
          Approach and Machine-Learning Algorithms
        </li>
        <li>
          <strong>Bala Eswari Macha</strong> — Examining the Land, Finance, and
          Policy Nexus: Pathways for Transit-Oriented Development in Emerging
          Economies
        </li>
        <li>
          <strong>Swaraj Bose</strong> — A microsimulation-based framework for
          on-street freight parking allocation in urban areas
        </li>
        <li>
          <strong>Aditya P Kumar</strong> — Integrating Deep-Learning–Derived
          Visual Indicators into Spatial Crash Severity Modelling: A Hybrid
          SLX–Negative Binomial Approach
        </li>
        <li>
          <strong>Aditi Gupta</strong> — A Digital Twin Simulation Framework for
          Urban Transit: Validating Full-Day Frequency Optimization and Fleet
          Efficiency
        </li>
        <li>
          <strong>Debarati Ghosh</strong> — Assessment of Transit Oriented
          Development Potential and Priority Areas along the East-West Metro
          Corridor in Kolkata Using AHP-SMCA
        </li>
        <li>
          <strong>Sneha Sahni</strong> — LSTM-based data-adaptive, multi-model
          hierarchical protocol for automated bus transit demand forecasting:
          Bridging short-term and long-term prediction systems
        </li>
      </ul>

      <p className="article__paragraph">
        A profound thank you to{' '}
        <strong>Prof. Debapratim Pandit</strong> for his invaluable guidance,
        and congratulations to all the authors!
      </p>

      <p className="article__paragraph">
        Are you attending <strong>#WCTR2026</strong>? Our team would love to
        connect with fellow researchers, practitioners, and industry leaders to
        discuss collaborations in road safety, activity-based modelling,
        Intelligent Transportation Systems (ITS), Transit-Oriented Development
        (TOD), and freight logistics.
      </p>
    </ArticleLayout>
  )
}

export default WCTR2026Accepted
