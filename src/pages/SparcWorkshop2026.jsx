import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import sparc from '../assets/sparc.webp'

function SparcWorkshop2026() {
  return (
    <ArticleLayout
      date="13 February 2026"
      heading="City Future Lab Research Presented at the SPARC Workshop 2026"
    >
      <p className="article__paragraph">
        Delighted to share that our recent research titled —{' '}
        <strong>
          "A Multi-Level Framework for User Compliance in Circular Economy"
        </strong>{' '}
        by <strong>Natasha Saraswati</strong> and{' '}
        <strong>Debapratim Pandit</strong> was presented at the{' '}
        <strong>
          SPARC Workshop on Advancing Circular Resource Systems via Organic
          Waste Recovery Technologies
        </strong>{' '}
        at Indian Institute of Technology, Kharagpur. It was organised by the
        Circular Engineering Research Group, Department of Civil Engineering,
        IIT Kharagpur from 5th – 7th February 2026.
      </p>

      <figure className="article__figure">
        <img
          src={sparc}
          alt="SPARC Workshop 2026 — Advancing Circular Resource Systems, IIT Kharagpur"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        Rising waste generation often outpaces management capabilities, leading
        to contamination that undermines recycling and resource recovery. This
        research highlights the need for targeted behavioural interventions,
        using micro and macro-level monitoring to improve source segregation.
        Subsequently, the study establishes a framework needed to transition from
        linear waste to a resilient circular economy.
      </p>

      <p className="article__paragraph">
        We thank <strong>Brajesh K Dubey</strong> for providing a platform that
        fosters the exchange of ideas and invites transformative perspectives
        among fellow researchers, engineers, industry experts, ULBs and policy
        makers, all united by a shared vision.
      </p>

      <p className="article__paragraph">
        We also congratulate Research Scholar{' '}
        <strong>Shinjini Banerjee</strong> for participating in the workshop.
      </p>
    </ArticleLayout>
  )
}

export default SparcWorkshop2026
