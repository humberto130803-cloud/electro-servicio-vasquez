import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import About from './components/About'
import WhyUs from './components/WhyUs'
import Promo from './components/Promo'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Location from './components/Location'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <About />
      <WhyUs />
      <Promo />
      <Reviews />
      <FAQ />
      <Location />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
