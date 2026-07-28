import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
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
      <Route path="/" element={<Navigate to="/coeupd" replace />} />
      <Route path="/coeupd" element={<COEUPD />} />
      <Route path="/coeupd/our-people" element={<OurPeople />} />
      <Route path="/coeupd/our-people/faculty" element={<FacultyDirectory />} />
    </Routes>
  )
}

export default App
