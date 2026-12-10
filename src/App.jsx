import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import JobOpenings from './pages/JobOpenings'
import Services from './pages/Services'
import Resource from './pages/Resource'
import Products from './pages/Products'
import CareEd from './pages/CareEd'
import PswProgram from './pages/PswProgram'
import CprFirstAid from './pages/CprFirstAid'
import FootCareManagement from './pages/FootCareManagement'
import PswIntern from './pages/PswIntern'
import GpsMedicalAlert from './pages/GpsMedicalAlert'

/**
 * ScrollToTop — resets scroll position on every route change.
 */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/**
 * App — layout shell + routing.
 *
 * NOTE: Per the Senior_Prompt instructions, ONLY the Home Page is built at this
 * stage. All nav links are wired with proper React Router paths so they are
 * ready for integration; until the remaining pages are created, any unknown
 * route redirects to Home to avoid broken/empty pages.
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-white">
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/job-openings" element={<JobOpenings />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/resource" element={<Resource />} />
          <Route path="/products" element={<Products />} />
          <Route path="/care-ed" element={<CareEd />} />
          <Route path="/care-ed/psw-program" element={<PswProgram />} />
          <Route path="/care-ed/cpr-first-aid" element={<CprFirstAid />} />
          <Route path="/care-ed/foot-care-management" element={<FootCareManagement />} />
          <Route path="/care-ed/psw-intern-program" element={<PswIntern />} />
          <Route path="/gps-medical-alert" element={<GpsMedicalAlert />} />
          {/* Future pages will be added here as they are built. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}