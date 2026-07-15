import './ProjectListSection.css'

/* ---------------------------------------------------------------------
   All project data lives here. Each category has a title and a list of
   rows; a row is { title } or { title, meta } when it carries
   author/year metadata. Numbering restarts per category.
   --------------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: 'research',
    title: 'Research Projects',
    rows: [
      {
        title:
          'An intelligent urban bus transit dispatch, control and surveillance system using artificial intelligence and user perception Ministry of Housing and Urban Affairs',
      },
      {
        title:
          'Developing software and hardware for fully automated self-service public electric bicycle and scooter sharing system: Pilot program at Central Vista New Delhi Ministry of Housing and Urban Affairs',
      },
      { title: 'Public Bicycle Sharing System IIT Kharagpur' },
      { title: 'Public Transportation Services in IIT Kharagpur' },
    ],
  },
  {
    id: 'consultancy',
    title: 'Consultancy Projects',
    rows: [
      {
        title:
          'Development of Smart and Green Staff Township of GSECL at Bhavnagar TPS GUJARAT STATE ELECTRICITY CORPORATION LIMITED',
      },
      {
        title:
          'DTH SWAYAM Prabha Architecture and Interior design Ministry of Education',
      },
      {
        title:
          'Redevelopment/Development of Smart and Green Staff Township of GSECL at Ukai TPS GUJARAT STATE ELECTRICITY CORPORATION LIMITED',
      },
      {
        title:
          'Training Center and Hostel Design at Wanakbori GUJARAT STATE ELECTRICITY CORPORATION LIMITED',
      },
      {
        title:
          'VIP guest house design at Gandhinagar GUJARAT STATE ELECTRICITY CORPORATION LIMITED',
      },
    ],
  },
  {
    id: 'thesis',
    title: 'PhD/Masters Thesis/Dissertation',
    rows: [
      {
        title:
          'Micro-Zonal Occupant-Centric Control (MZOCC): A Novel Method to Reduce Air-Conditioning Energy Consumption',
        meta: 'Jeslu Celine Jacob (2024)',
      },
      {
        title:
          'A Daily Activity-Travel Simulator for India Incorporating Multiday and Spatio-Temporal Interdependencies',
        meta: 'Suchismita Nayak (2024)',
      },
      {
        title:
          'A Simulation-based Assessment of Demand-Supply Interactions for Ridesourcing Services in an Urban Environment',
        meta: 'Jayita Chakraborty (2023)',
      },
      {
        title:
          'A Simulation-Based Study of Hyper-Local Food Delivery and its Impact on Urban Environment and Employment',
        meta: 'Dipyaman Sinha (2022)',
      },
      {
        title:
          'Identifying Urban Neighbourhood Level Infrastructure catering to the Quality of Life of Indian elderly',
        meta: 'Suparna Saha (2021)',
      },
      {
        title:
          'A Simulation Based Optimization for Frequency Setting and Timetable Development for a Single Bus Route Considering Individual Passenger Journey Experience',
        meta: 'Krishanu Santra (2020)',
      },
      {
        title:
          'A Framework to Improve Bus Transit Service Quality Considering the Asymmetric Relationship between User Satisfaction and Service Level',
        meta: 'Tiyali Bose (2020)',
      },
    ],
  },
]

/* Material Symbols "person". */
function PersonIcon({ className }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  )
}

/* A single bordered project row. Rendered as a plain div for now (not
   clickable); swap to an <a>/<Link> with an href once detail pages exist. */
function ProjectRow({ number, title, meta }) {
  return (
    <div className="projectRow">
      <span className="projectRow__number">{number}</span>
      <span
        className={`projectRow__content${
          meta ? ' projectRow__content--meta' : ''
        }`}
      >
        <span className="projectRow__title">{title}</span>
        {meta && (
          <span className="projectRow__meta">
            <PersonIcon className="projectRow__person" />
            <span className="projectRow__metaText">{meta}</span>
          </span>
        )}
      </span>
    </div>
  )
}

function ProjectListSection() {
  return (
    <div className="projectList">
      {CATEGORIES.map((category) => (
        <section className="projectCategory" key={category.id}>
          <header className="projectCategory__head">
            <span className="projectCategory__dot" aria-hidden="true" />
            <h2 className="projectCategory__title">{category.title}</h2>
          </header>

          <div className="projectCategory__rows">
            {category.rows.map((row, i) => (
              <ProjectRow
                key={i}
                number={i + 1}
                title={row.title}
                meta={row.meta}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default ProjectListSection
