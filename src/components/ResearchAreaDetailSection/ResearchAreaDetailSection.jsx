import advancedTransportation from '../../assets/Advanced Transportation.jpg'
import urbanInformatics from '../../assets/Urban Informatics.webp'
import urbanUtilities from '../../assets/Urban Utilities.webp'
import productDevelopment from '../../assets/Product Development.webp'
import Reveal from '../Reveal/Reveal.jsx'
import './ResearchAreaDetailSection.css'

/* ---------------------------------------------------------------------
   All research-area content lives in this array. Rows render in order;
   the CSS alternates image/text sides via :nth-child(even) on desktop
   and laptop, and stacks image-first on tablet/phone.
   --------------------------------------------------------------------- */
const AREAS = [
  {
    id: 'advanced-transportation',
    title: 'Advanced Transportation Planning',
    descriptor:
      'Land-Use Transportation modelling, Non-motorized transportation, Public transportation, Shared mobility & logistics',
    paragraph:
      'Our research focuses on developing data-driven transportation systems that improve urban mobility, accessibility, and sustainability. We investigate land use–transportation interactions, public transit performance, shared mobility, logistics, and non-motorized transportation to support informed planning and policy decisions. By combining spatial analysis, simulation, and emerging technologies, we help create efficient, resilient, and people-centered transportation networks for rapidly evolving urban environments.',
    image: advancedTransportation,
  },
  {
    id: 'urban-informatics',
    title: 'Urban Informatics',
    descriptor:
      'Advanced spatial analytics, Database development, Big data analytics, Simulator development, Internet of things',
    paragraph:
      'Urban Informatics at City Future Lab integrates geospatial technologies, advanced spatial analytics, database development, big data processing, simulation, and Internet of Things (IoT) systems to better understand urban dynamics. We develop digital tools and decision-support platforms that transform complex urban data into actionable insights, enabling evidence-based planning, smarter governance, and innovative solutions for sustainable and resilient cities.',
    image: urbanInformatics,
  },
  {
    id: 'urban-utilities',
    title: 'Urban Utilities & Services Planning',
    descriptor:
      'Sanitation and drainage, Municipal solid waste management',
    paragraph:
      'Our research addresses the planning and optimization of essential urban services, including sanitation, drainage, and municipal solid waste management. Using spatial analysis, data-driven modeling, and digital technologies, we evaluate infrastructure performance and service delivery to support efficient, resilient, and environmentally responsible urban systems that improve public health, resource management, and quality of life.',
    image: urbanUtilities,
  },
  {
    id: 'product-development',
    title: 'Product Development',
    descriptor:
      'Developing intelligent software, hardware, and connected systems for smarter urban environments.',
    paragraph:
      'City Future Lab develops innovative digital and physical technologies that address real-world urban challenges. Our interdisciplinary research spans intelligent software, embedded systems, IoT devices, hardware prototypes, and decision-support platforms for mobility, infrastructure, and urban services. By integrating engineering, design, and urban analytics, we create scalable, user-centered solutions that bridge research, prototyping, and practical implementation in smart cities.',
    image: productDevelopment,
  },
]

function ResearchAreaDetailSection() {
  return (
    <div className="raList">
      {AREAS.map((area) => (
        <section className="raRow" key={area.id} id={area.id}>
          <Reveal
            as="img"
            className="raImage"
            src={area.image}
            alt={area.title}
            loading="lazy"
          />

          <div className="raText">
            <h2 className="raTitle">{area.title}</h2>
            <p className="raDescriptor">{area.descriptor}</p>
            <p className="raParagraph">{area.paragraph}</p>
          </div>
        </section>
      ))}
    </div>
  )
}

export default ResearchAreaDetailSection
