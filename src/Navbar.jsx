import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from './useTheme'
import vivrLogo from './assets/Logo.png'
import './Navbar.css'

const navLinks = [
  { label: 'Safety', href: '#safety' },
  { label: 'Video Dates', href: '#video-dates' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Vision', href: '#vision' },
]

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      className="theme-toggle"
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle theme"
      id="theme-toggle-btn"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Sun icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Moon icon */}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleAnchorClick = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 400)
    }
    setMobileOpen(false)
  }

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Vivr Home">
          <img src={vivrLogo} alt="Vivr" className="navbar__logo-img" />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.to ? (
                <Link to={link.to} className="navbar__link">
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="navbar__link"
                  onClick={(e) => handleAnchorClick(e, link.href)}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="navbar__actions">
          {/* Instagram link */}
          <motion.a
            href="https://instagram.com/vivr.in"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__insta"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Vivr on Instagram"
            title="Follow @vivr.in on Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
            <span>@vivr.in</span>
          </motion.a>

          {/* Theme toggle */}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          {/* Pricing CTA */}
          <div className="navbar__cta-wrapper">
            <motion.button
              className="navbar__cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={() => navigate('/pricing')}
            >
              <span>View Plans</span>
            </motion.button>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="hamburger-btn"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link, i) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="navbar__mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="navbar__mobile-link"
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link.label}
                </motion.a>
              )
            )}

            <div className="navbar__mobile-divider" />

            <Link to="/privacy" className="navbar__mobile-link navbar__mobile-link--sm" onClick={() => setMobileOpen(false)}>Privacy Policy</Link>
            <Link to="/terms" className="navbar__mobile-link navbar__mobile-link--sm" onClick={() => setMobileOpen(false)}>Terms of Service</Link>
            <Link to="/safety" className="navbar__mobile-link navbar__mobile-link--sm" onClick={() => setMobileOpen(false)}>Safety Guidelines</Link>
            <Link to="/contact" className="navbar__mobile-link navbar__mobile-link--sm" onClick={() => setMobileOpen(false)}>Contact</Link>

            {/* Mobile bottom row: Instagram + Theme toggle */}
            <div className="navbar__mobile-bottom">
              <a
                href="https://instagram.com/vivr.in"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar__mobile-insta"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8"/>
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
                </svg>
                @vivr.in
              </a>
              <button className="navbar__mobile-theme" onClick={toggleTheme}>
                {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
              </button>
            </div>

            <button
              className="navbar__mobile-cta"
              onClick={() => {
                setMobileOpen(false)
                navigate('/pricing')
              }}
            >
              View Plans
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
