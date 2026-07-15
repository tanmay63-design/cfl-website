import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import reviewPub from '../assets/review_publications.jpg'

function VehicleOwnershipReview() {
  return (
    <ArticleLayout
      date="17 February 2026"
      heading="New Publication Alert: Review of Vehicle Ownership Research: Insights from the Global South"
    >
      <figure className="article__figure">
        <img
          src={reviewPub}
          alt="Review of Vehicle Ownership Research: Insights from the Global South"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We're excited to share our latest publication:{' '}
        <strong>
          "Review of Vehicle Ownership Research: Insights from the Global South"
        </strong>
      </p>

      <p className="article__paragraph">
        Authored by <strong>Somnath Bhui</strong> and{' '}
        <strong>Debapratim Pandit</strong> from City Future Lab, this paper is a
        systematic literature review of 80+ articles on Vehicle Ownership,
        synthesising them from the perspective of the Global South. It has used
        Latent Dirichlet Allocation (LDA) to reduce the researcher bias in
        identifying themes for discussion. It highlights the use of Retrospective
        Mobility Biography (RMB) to construct longitudinal data in data-scarce
        scenarios. The way forward is to develop a dynamic Vehicle Ownership
        model that is capable of handling heterogeneity and state dependence,
        specifically tailored for India's resource-constrained contexts.
      </p>

      <p className="article__paragraph">
        This work makes a significant contribution toward building more
        contextually appropriate and robust vehicle ownership models for rapidly
        growing urban areas in the Global South.
      </p>

      <p className="article__paragraph">
        Read the full paper:{' '}
        <a
          href="https://www.tandfonline.com/doi/full/10.1080/12265934.2026.2627018"
          target="_blank"
          rel="noopener noreferrer"
          className="article__link"
        >
          tandfonline.com — Review of Vehicle Ownership Research
        </a>
      </p>
    </ArticleLayout>
  )
}

export default VehicleOwnershipReview
