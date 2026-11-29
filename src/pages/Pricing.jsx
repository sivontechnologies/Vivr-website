import { useEffect } from 'react'
import Navbar from '../Navbar'
import PricingSection from '../PricingSection'
import Footer from '../Footer'

export default function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main>
        <PricingSection />
      </main>
      <Footer />
    </div>
  )
}
