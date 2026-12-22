import Hero from '../components/Sections/hero'
import LogoMarquee from '../components/Sections/logoMarquee'
import StatsBar from '../components/Sections/StatsBar'
import ServicesGrid from '../components/Sections/ServicesGrid'
import CaseStudies from '../components/Sections/CaseStudies'
import Testimonials from '../components/Sections/Testimonials'
import TechStack from '../components/Sections/TechStack'
import CtaBanner from '../components/Sections/CtaBanner'
import IndustriesSection from '../components/Sections/IndustriesSection'
import { Helmet } from 'react-helmet-async'
const Home = () => {
  return (
    <div>
            <Helmet>
        <title>
          Fiveloop | AI & Full Stack Software Development Company
        </title>

        <meta
          name="description"
          content="Fiveloop builds scalable web applications, AI agents, SaaS platforms, and enterprise software."
        />
      </Helmet>

     <Hero />
     <LogoMarquee />
     <StatsBar/>
     <ServicesGrid />
     <IndustriesSection />
     <CaseStudies />
     <TechStack/>
     <Testimonials />
     <CtaBanner/>
    </div>
  )
}

export default Home