import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'

function ResidentialRelocationPublication() {
  return (
    <ArticleLayout
      date="11 November 2025"
      heading="New Publication Alert: Decision Trajectories in the Residential Relocation Process"
    >
      <p className="article__paragraph">
        We're excited to share our latest publication:{' '}
        <strong>
          "Identifying decision trajectories and explaining choice set
          heterogeneity through dependencies across decision dimensions in the
          residential relocation process."
        </strong>
      </p>

      <p className="article__paragraph">
        Authored by <strong>Preety Saini</strong> and{' '}
        <strong>Debapratim Pandit</strong>, this study explores the qualitative
        analysis of decision trajectories of households during the residential
        relocation process.
      </p>

      <p className="article__paragraph">
        The paper introduces a novel approach to model housing search behaviour
        by incorporating decision trajectories into choice set generation,
        paving the way for more realistic and comprehensive residential location
        choice models. By uncovering how triggers and housing search behaviours
        interact and depend on each other, this research deepens our
        understanding of the complex decision-making process households
        undertake when moving homes.
      </p>

      <p className="article__paragraph">
        Read the research paper for in-depth insights on how residential
        location choice happens in urban India:{' '}
        <a
          href="https://link.springer.com/article/10.1007/s10901-025-10234-w"
          target="_blank"
          rel="noopener noreferrer"
          className="article__link"
        >
          link.springer.com — Decision Trajectories in Residential Relocation
        </a>
      </p>
    </ArticleLayout>
  )
}

export default ResidentialRelocationPublication
