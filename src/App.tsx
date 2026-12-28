import AiWorkflow from './components/AiWorkflow'
import CaseStudies from './components/CaseStudies'
import ContactCTA from './components/ContactCTA'
import Experience from './components/Experience'
import Footer from './components/Footer'
import GoogleAnalytics from './components/GoogleAnalytics'
import Header from './components/Header'
import Hero from './components/Hero'
import ImpactLedger from './components/ImpactLedger'
import Labs from './components/Labs'
import Skills from './components/Skills'

function App() {
  return (
    <>
      <GoogleAnalytics />
      <Header />
      <main id="top">
        <Hero />
        <ImpactLedger />
        <CaseStudies />
        <AiWorkflow />
        <Labs />
        <Experience />
        <Skills />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
