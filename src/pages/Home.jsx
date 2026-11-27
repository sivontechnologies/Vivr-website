import { useEffect } from 'react'
import { useTheme } from '../useTheme'
import Navbar from '../Navbar'
import Hero from '../Hero'
import StatsSection from '../StatsSection'
import VideoDates from '../VideoDates'
import BentoFeatures from '../BentoFeatures'
import HowItWorks from '../HowItWorks'
import PricingSection from '../PricingSection'
import Testimonials from '../Testimonials'
import AppBanner from '../AppBanner'
import Footer from '../Footer'

export default function Home() {
  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (!target) return
      const id = target.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <VideoDates />
        <BentoFeatures />
        <HowItWorks />
        <PricingSection />
        <Testimonials />
        <AppBanner />
      </main>
      <Footer />
    </div>
  )
}
