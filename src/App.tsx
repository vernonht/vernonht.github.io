import AIDLC from './components/AIDLC'
import CaseStudies from './components/CaseStudies'
import GoogleAnalytics from './components/GoogleAnalytics'
import Header from './components/Header'
import Hero from './components/Hero'
import ImpactLedger from './components/ImpactLedger'
import Labs from './components/Labs'

function App() {
  return (
    <>
      <GoogleAnalytics />
      <Header />
      <main id="top">
        <Hero />
        <ImpactLedger />
        <CaseStudies />
        <AIDLC />
        <Labs />
      </main>
    </>
  )
}

export default App
