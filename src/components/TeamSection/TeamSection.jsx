import TeamMemberCard from '../TeamMemberCard/TeamMemberCard.jsx'
import debapratim from '../../assets/Debapratim Pandit.webp'
import aditya from '../../assets/Aditya P Kumar.webp'
import natasha from '../../assets/Natasha.webp'
import shinjini from '../../assets/Shinjini.webp'
import swaraj from '../../assets/Swaraj Bose.webp'
import macha from '../../assets/Macha Bala Eswari.webp'
import krati from '../../assets/Krati Sharma.webp'
import jayesh from '../../assets/Jayesh.webp'
import arnish from '../../assets/Arnish.webp'
import munfed from '../../assets/Munfed.webp'
import kiran from '../../assets/Kiran.webp'
import priya from '../../assets/Priya.webp'
import dhuruvaloshini from '../../assets/Dhuruvaloshini.webp'
import aditi from '../../assets/Aditi.webp'
import sneha from '../../assets/Sneha.webp'
import subhajit from '../../assets/subhajit.webp'
import sahil from '../../assets/Sahil.webp'
import ashirbad from '../../assets/Ashirbad.webp'
import tanmay from '../../assets/Tanmay.webp'
import hardik from '../../assets/Hardik.webp'
import ashutosh from '../../assets/Ashutosh.webp'
import deepankar from '../../assets/deepankar.webp'
import './TeamSection.css'

/* ---------------------------------------------------------------------
   All team data. Each section has a title and a members array; a member
   is { name, role, image }. `image: null` renders an initials
   placeholder in the card until a photo is added to /assets.
   NOTE: Deepankar Nayek has no photo in assets yet — add the file and
   swap `null` for an import to show it.
   --------------------------------------------------------------------- */
const teamSections = [
  {
    title: 'Professor',
    members: [
      {
        name: 'Prof. Debapratim Pandit',
        role: 'Professor at Department of Architecture and Regional Planning',
        image: debapratim,
      },
    ],
  },
  {
    title: 'PhD Scholars (Current)',
    members: [
      {
        name: 'Aditya P Kumar',
        role: 'Area of Research: Transportation Planning',
        image: aditya,
      },
      {
        name: 'Natasha Saraswati',
        role: 'Area of Research: Transportation Planning',
        image: natasha,
      },
      {
        name: 'Shinjini Banerjee',
        role: 'Area of Research: Transportation planning and Solid waste management',
        image: shinjini,
      },
      {
        name: 'Swaraj Bose',
        role: 'Area of Research: Transportation Planning',
        image: swaraj,
      },
      {
        name: 'Macha Bala Eswari',
        role: 'Area of Research: Transportation Planning',
        image: macha,
      },
    ],
  },
  {
    title: 'Project Staff',
    members: [
      { name: 'Krati Sharma', role: 'Designation : Project Manager', image: krati },
      { name: 'Jayesh Dubey', role: 'Designation : Software Engineer', image: jayesh },
      { name: 'Arnish Baruah', role: 'Designation : Software Developer', image: arnish },
      { name: 'Munfed Ali', role: 'Designation : Software Engineer', image: munfed },
      { name: 'Deepankar Nayek', role: 'Designation : Software Developer', image: deepankar },
      { name: 'Kiran Chavan', role: 'Designation : Architect', image: kiran },
      { name: 'Priya R', role: 'Designation : Urban Planner', image: priya },
      { name: 'Dhuruvaloshini', role: 'Designation : Landscape Architect', image: dhuruvaloshini },
      { name: 'Aditi Gupta', role: 'Designation : Urban Planner', image: aditi },
      { name: 'Sneha Saini', role: 'Designation : Urban Planner', image: sneha },
      { name: 'Subhajit Nayek', role: 'Designation : Operations', image: subhajit },
      { name: 'Sahil Soni', role: 'Designation : Mobile Developer', image: sahil },
      { name: 'Ashirbad Rath', role: 'Designation : Urban Planner', image: ashirbad },
      { name: 'Tanmay Pendse', role: 'Designation : UI/UX/Product Designer', image: tanmay },
    ],
  },
  {
    title: 'Interns',
    members: [
      { name: 'Hardik Shandilya', role: 'Designation : Software Developer Intern', image: hardik },
      { name: 'Ashutosh Maurya', role: 'Designation : Software Developer Intern', image: ashutosh },
    ],
  },
]

/* Kebab-case id from a section title, for stable keys / anchors. */
const toId = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function TeamSection() {
  return (
    <div className="teamContent">
      {teamSections.map((section) => (
        <section className="teamCategory" key={toId(section.title)}>
          <header className="teamCategory__head">
            <span className="teamCategory__dot" aria-hidden="true" />
            <h2 className="teamCategory__title">{section.title}</h2>
          </header>

          <div className="teamGrid">
            {section.members.map((member, index) => (
              <TeamMemberCard
                key={member.name}
                name={member.name}
                role={member.role}
                image={member.image}
                index={index}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default TeamSection
