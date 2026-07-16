import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import inventive1 from '../assets/inventive_1.jpg'
import inventive2 from '../assets/inventive_2.webp'

function IInvenTiv2026() {
  return (
    <ArticleLayout
      date="16 April 2026"
      heading="City Future Lab Showcases PUBBS Transit at IInvenTiv 2026"
    >
      <p className="article__paragraph">
        The City Future Lab (CFL) was pleased to participate in the{' '}
        <strong>IInvenTiv 2026</strong>, held at Indian Institute of Technology
        (Indian School of Mines), Dhanbad on 6–7 April 2026; a flagship platform
        by the Ministry of Education, Government of India, bringing together
        leading institutions to showcase indigenous innovations and accelerate
        research-to-technology translation.
      </p>

      <figure className="article__figure">
        <img
          src={inventive1}
          alt="City Future Lab at IInvenTiv 2026, IIT (ISM) Dhanbad"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        Under the guidance of <strong>Prof. Debapratim Pandit</strong>, the CFL
        team presented:
      </p>

      <p className="article__paragraph">
        <strong>PUBBS Transit</strong> — An Intelligent Urban Bus Transit
        Dispatch, Control and Surveillance System Using Artificial Intelligence
        and User Perception
      </p>

      <p className="article__paragraph">
        Presented by <strong>Sneha Sahni</strong>,{' '}
        <strong>Aditi Gupta</strong> &amp; <strong>Krati Sharma</strong>
      </p>

      <figure className="article__figure">
        <img
          src={inventive2}
          alt="PUBBS Transit presentation at IInvenTiv 2026"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        <strong>PUBBS Transit</strong> is an AI-powered, end-to-end platform
        designed to transform urban bus operations from static and reactive
        systems into predictive, data-driven mobility networks. By integrating
        demand forecasting, scheduling optimization, real-time monitoring, and
        surveillance within a unified system, PUBBS addresses critical challenges
        such as inefficient resource utilization, unreliable services, and
        limited operational control.
      </p>

      <p className="article__paragraph">
        With validation from the Ministry of Housing and Urban Affairs and
        ongoing pilots in Bhubaneswar and Kanpur, the system is positioned for
        large-scale deployment, contributing to more reliable, efficient, and
        sustainable public transport systems.
      </p>

      <p className="article__paragraph">
        We thank the organizers for providing a valuable platform to engage with
        innovators, researchers, and industry leaders across the country.
      </p>

      <p className="article__paragraph">
        Looking forward to continued collaboration towards building smarter, more
        resilient urban mobility systems.
      </p>
    </ArticleLayout>
  )
}

export default IInvenTiv2026
