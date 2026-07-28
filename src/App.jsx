import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ResearchAreas from './pages/ResearchAreas.jsx'
import ContactUs from './pages/ContactUs.jsx'
import TeamMembers from './pages/TeamMembers.jsx'
import WCTR2026 from './pages/WCTR2026.jsx'
import ProfPanditAppointments from './pages/ProfPanditAppointments.jsx'
import WCTR2026Accepted from './pages/WCTR2026Accepted.jsx'
import VehicleOwnershipReview from './pages/VehicleOwnershipReview.jsx'
import IInvenTiv2026 from './pages/IInvenTiv2026.jsx'
import SparcWorkshop2026 from './pages/SparcWorkshop2026.jsx'
import TravelAttitudesPublication from './pages/TravelAttitudesPublication.jsx'
import RiseConclave2025 from './pages/RiseConclave2025.jsx'
import CTRG2025 from './pages/CTRG2025.jsx'
import UMI2025 from './pages/UMI2025.jsx'
import ResidentialRelocationPublication from './pages/ResidentialRelocationPublication.jsx'
import RecentUpdates from './pages/RecentUpdates/RecentUpdates.jsx'
import COEUPD from './pages/COEUPD.jsx'
import OurPeople from './pages/OurPeople.jsx'
import FacultyDirectory from './pages/FacultyDirectory.jsx'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/research-areas" element={<ResearchAreas />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/team" element={<TeamMembers />} />
      <Route path="/updates/wctr-2026" element={<WCTR2026 />} />
      <Route path="/updates/prof-pandit-appointments" element={<ProfPanditAppointments />} />
      <Route path="/updates/wctr-2026-accepted" element={<WCTR2026Accepted />} />
      <Route path="/updates/vehicle-ownership-review" element={<VehicleOwnershipReview />} />
      <Route path="/updates/iinventiv-2026" element={<IInvenTiv2026 />} />
      <Route path="/updates/sparc-workshop-2026" element={<SparcWorkshop2026 />} />
      <Route path="/updates/travel-attitudes-publication" element={<TravelAttitudesPublication />} />
      <Route path="/updates/rise-conclave-2025" element={<RiseConclave2025 />} />
      <Route path="/updates/ctrg-2025" element={<CTRG2025 />} />
      <Route path="/updates/umi-2025" element={<UMI2025 />} />
      <Route path="/updates/residential-relocation-publication" element={<ResidentialRelocationPublication />} />
      <Route path="/recent-updates" element={<RecentUpdates />} />
      <Route path="/coeupd" element={<COEUPD />} />
      <Route path="/coeupd/our-people" element={<OurPeople />} />
      <Route path="/coeupd/our-people/faculty" element={<FacultyDirectory />} />
    </Routes>
  )
}

export default App
