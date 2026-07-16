import ArticleLayout from '../components/ArticleLayout/ArticleLayout.jsx'
import hod1 from '../assets/hod_1.webp'
import hod2 from '../assets/hod_2.webp'

function ProfPanditAppointments() {
  return (
    <ArticleLayout
      date="01 July 2026"
      heading="Celebrating Prof. Debapratim Pandit's New Leadership Appointments"
    >
      <p className="article__paragraph">
        Congratulations to Prof. Debapratim Pandit! The City Future Lab extends
        its heartfelt congratulations to Prof. Debapratim Pandit on his
        appointment as the{' '}
        <strong>
          Head, Department of Architecture &amp; Regional Planning, IIT
          Kharagpur
        </strong>
        , effective 1st July.
      </p>

      <figure className="article__figure">
        <img
          src={hod1}
          alt="Prof. Debapratim Pandit — Head, Department of Architecture & Regional Planning, IIT Kharagpur"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        We are equally delighted to congratulate him on his appointments as:
      </p>

      <ul className="article__list">
        <li>
          Chairperson, Ranbir and Chitra Gupta School of Infrastructure Design
          and Management (RCGSIDM), IIT Kharagpur
        </li>
        <li>
          Chairman,{' '}
          <strong>
            Centre of Excellence in Urban Planning and Design (CoE-UPD), IIT
            Kharagpur
          </strong>
        </li>
      </ul>

      <figure className="article__figure">
        <img
          src={hod2}
          alt="Prof. Debapratim Pandit — Centre of Excellence in Urban Planning and Design"
          className="article__image"
        />
      </figure>

      <p className="article__paragraph">
        The City Future Lab looks forward to continuing its journey under his
        inspiring leadership, driving impactful research and innovation toward
        creating smarter, more sustainable, and resilient cities.
      </p>

      <p className="article__paragraph">
        We wish you every success in these distinguished roles.
      </p>
    </ArticleLayout>
  )
}

export default ProfPanditAppointments
