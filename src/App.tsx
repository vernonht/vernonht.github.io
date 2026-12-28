import CaseStudies from './components/CaseStudies'
import GoogleAnalytics from './components/GoogleAnalytics'
import Header from './components/Header'
import Hero from './components/Hero'
import ImpactLedger from './components/ImpactLedger'

function App() {
  return (
    <>
      <GoogleAnalytics />
      <Header />
      <main id="top">
        <Hero />
        <ImpactLedger />
        <CaseStudies />
      </main>
    </>
  )
}

export default App
