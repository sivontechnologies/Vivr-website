import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CursorEffect from './CursorEffect'
import AnimatedBackground from './AnimatedBackground'
import Home from './pages/Home'
import PrivacyPolicy from './PrivacyPolicy'
import TermsOfService from './TermsOfService'
import SafetyGuidelines from './SafetyGuidelines'
import Contact from './Contact'
import RefundPolicy from './RefundPolicy'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      {/* Animated wave background — behind everything */}
      <AnimatedBackground />
      {/* Global water ripple cursor — in front of everything */}
      <CursorEffect />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/safety" element={<SafetyGuidelines />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}
