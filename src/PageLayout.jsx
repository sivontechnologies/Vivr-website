import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import vivrLogo from './assets/VivrLogo.png'
import './PageLayout.css'

export default function PageLayout({ children, title, subtitle, eyebrow, accentColor }) {
  const location = useLocation()

  return (
    <div className="page-layout">
      {/* Shared Navbar for inner pages */}
      <nav className="page-nav">
        <div className="container page-nav__inner">
          <Link to="/" className="page-nav__logo">
            <img src={vivrLogo} alt="Vivr" className="page-nav__logo-img" />
            <span className="gradient-text page-nav__logo-text">vivr</span>
          </Link>
          <Link to="/" className="page-nav__back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Page hero header */}
      <header className="page-hero">
        {/* Animated gradient orbs */}
        <div className="page-hero__orb page-hero__orb--1" style={{ background: `radial-gradient(circle, ${accentColor || 'rgba(198,121,227,0.2)'} 0%, transparent 70%)` }} />
        <div className="page-hero__orb page-hero__orb--2" />
        <div className="page-hero__grain" aria-hidden="true" />

        <div className="container">
          <motion.div
            className="page-hero__content"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {eyebrow && (
              <span className="page-hero__eyebrow">{eyebrow}</span>
            )}
            <h1 className="page-hero__title gradient-text">{title}</h1>
            {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
          </motion.div>
        </div>
      </header>

      {/* Page content */}
      <motion.main
        className="page-content container"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>

      {/* Page footer */}
      <footer className="page-footer">
        <div className="container page-footer__inner">
          <Link to="/" className="page-footer__logo">
            <img src={vivrLogo} alt="Vivr" className="page-footer__logo-img" />
            <span className="gradient-text">vivr</span>
          </Link>
          <div className="page-footer__links">
            <Link to="/privacy" className="page-footer__link">Privacy</Link>
            <Link to="/terms" className="page-footer__link">Terms</Link>
            <Link to="/safety" className="page-footer__link">Safety</Link>
            <Link to="/contact" className="page-footer__link">Contact</Link>
          </div>
          <p className="page-footer__copy">© {new Date().getFullYear()} Vivr. All rights reserved.</p>
          <div className="page-footer__sivon">
            <span>A Product of </span>
            <span className="gradient-text" style={{ fontWeight: 700 }}>Sivon Technologies</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
