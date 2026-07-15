import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import preetyPub from '../assets/preety_publication.jpg'

function TravelAttitudesPublication() {
  return (
    <ArticleLayout
      date="09 February 2026"
      heading="New Publication Alert: Do Travel and Location Attitudes Differ Between Households Seeking Rental and Ownership Housing"
    >
      <p className="article__paragraph">
        We're excited to share our latest publication:{' '}
        <strong>
          "Do Travel and Location Attitudes Differ Between Households Seeking
          Rental and Ownership Housing"
        </strong>
      </p>

      <figure className="article__figure">
        <img
          src={preetyPub}
          alt="Do Travel and Location Attitudes Differ Between Households Seeking Rental and Ownership Housing"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        Authored by <strong>Preety Saini</strong> and{' '}
        <strong>Debapratim Pandit</strong> from City Future Lab, this study
        explores a crucial yet under-researched dimension of residential
        relocation — how travel and location-related attitudes differ between
        households searching for rental versus owned accommodation.
      </p>

      <p className="article__paragraph">
        While tenure choice is often seen purely through an economic lens, this
        research reveals significant behavioural differences that shape mobility
        patterns and housing demand in urban areas. Through analysis of 459
        recently moved households in Biddhanagar Municipal Corporation and
        Newtown, India, the study uncovers distinct attitude patterns:
      </p>

      <ul className="article__list">
        <li>
          <strong>Households searching for owned accommodation</strong> show
          preference for personal modes of transport, acceptance of greater
          distances from workplace, and prioritize dwelling characteristics over
          location.
        </li>
        <li>
          <strong>Renters</strong> demonstrate contrasting attitudes, placing
          higher value on accessibility and locational characteristics.
        </li>
      </ul>

      <p className="article__paragraph">
        These insights are particularly valuable for developing sustainable land
        use and transportation policies in rapidly urbanizing Indian cities,
        where understanding the interplay between housing tenure decisions and
        travel behaviour is essential for effective urban planning.
      </p>

      <p className="article__paragraph">
        This work continues our research efforts in understanding residential
        location choice behaviour in the Indian context, contributing to more
        nuanced and realistic urban planning frameworks.
      </p>

      <p className="article__paragraph">
        Read the full paper:{' '}
        <a
          href="https://www.jstage.jst.go.jp/article/easts/16/0/16_PP4198/_article/-char/en"
          target="_blank"
          rel="noopener noreferrer"
          className="article__link"
        >
          jstage.jst.go.jp — Do Travel and Location Attitudes Differ
        </a>
      </p>
    </ArticleLayout>
  )
}

export default TravelAttitudesPublication
