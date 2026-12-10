import Hero from '../components/sections/Hero'
import Stats from '../components/sections/Stats'
import ServicesPreview from '../components/sections/ServicesPreview'
import About from '../components/sections/About'
import EducationalVideos from '../components/sections/EducationalVideos'
import CoursesWorkshops from '../components/sections/CoursesWorkshops'
import CareerCTA from '../components/sections/CareerCTA'
import TrustBar from '../components/sections/TrustBar'

/**
 * Home — SeniorWatch landing page.
 * Sections assembled per the Senior_Prompt spec.
 *
 * TrustBar sits at the end (above the Footer) as a closing credibility strip,
 * kept far from the Stats band to avoid the two reading as duplicated data.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <About />
      <EducationalVideos />
      <CoursesWorkshops />
      <CareerCTA />
      <TrustBar />
    </>
  )
}