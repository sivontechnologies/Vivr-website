import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import girlImg from './assets/girl.jpg'
import './Hero.css'

/* ── Animated Aurora Background ── */
function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <div className="aurora__orb aurora__orb--1" />
      <div className="aurora__orb aurora__orb--2" />
      <div className="aurora__orb aurora__orb--3" />
      <div className="aurora__orb aurora__orb--4" />
    </div>
  )
}

/* ── 3D Tilt Phone Mockup ── */
function PhoneMockup() {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 100, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 100, damping: 20 })

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    x.set(nx)
    y.set(ny)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className="phone-tilt-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="phone-frame"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -14, 0] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
      >
        {/* Phone screen content */}
        <div className="phone-screen">
          {/* Status bar */}
          <div className="phone-status-bar">
            <span>9:41</span>
            <div className="phone-status-icons">
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <rect x="0" y="3" width="3" height="9" rx="1" fill="currentColor" opacity="0.4"/>
                <rect x="4.5" y="2" width="3" height="10" rx="1" fill="currentColor" opacity="0.6"/>
                <rect x="9" y="0" width="3" height="12" rx="1" fill="currentColor" opacity="0.8"/>
                <rect x="13.5" y="0" width="2.5" height="12" rx="1" fill="currentColor"/>
              </svg>
              <svg width="16" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.5 8.5a13 13 0 0121 0M5 12a10 10 0 0114 0M8.5 15.5a6 6 0 017 0M12 19h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
              </svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
                <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeOpacity="0.35"/>
                <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/>
                <path d="M23 4v4a2 2 0 000-4z" fill="currentColor" opacity="0.4"/>
              </svg>
            </div>
          </div>

          {/* App header */}
          <div className="phone-app-header">
            <div className="phone-app-logo">
              <span className="gradient-text">vivr</span>
            </div>
            <div className="phone-verified-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Verified</span>
            </div>
          </div>

          {/* Match profile card */}
          <div className="phone-match-card">
            <img src={girlImg} alt="Ananya" className="phone-match-photo" />
            <div className="phone-profile-gradient" />
            <div className="phone-profile-info">
              <div className="phone-profile-name">Ananya, 21 ✓</div>
              <div className="phone-profile-loc">📍 Delhi · 2km away</div>
            </div>
            <div className="phone-verification-stamp">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Selfie Verified
            </div>
          </div>

          {/* Video call UI */}
          <div className="phone-video-ui">
            <div className="phone-video-label">
              <div className="phone-live-dot" />
              <span>HD Video Date</span>
            </div>
            <div className="phone-video-avatars">
              <div className="phone-avatar phone-avatar--you">
                <div className="phone-avatar-gradient phone-avatar-gradient--1" />
                <span>You</span>
              </div>
              <div className="phone-video-waveform">
                {[3, 7, 5, 9, 4, 8, 6, 10, 5, 7].map((h, i) => (
                  <motion.div
                    key={i}
                    className="phone-waveform-bar"
                    animate={{ height: [`${h * 2}px`, `${h * 4}px`, `${h * 2}px`] }}
                    transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.08 }}
                  />
                ))}
              </div>
              <div className="phone-avatar phone-avatar--match">
                <div className="phone-avatar-gradient phone-avatar-gradient--2" />
                <span>Ananya</span>
              </div>
            </div>

            {/* Call controls */}
            <div className="phone-call-controls">
              <div className="phone-ctrl phone-ctrl--mute">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" fill="currentColor"/>
                  <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="phone-ctrl phone-ctrl--end">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .82h3a2 2 0 012 1.72c.127 1.07.36 2.12.7 3.12a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.14-1.14a2 2 0 012.11-.45c1 .34 2.05.573 3.12.7a2 2 0 011.72 2.01z" fill="currentColor"/>
                </svg>
              </div>
              <div className="phone-ctrl phone-ctrl--video">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M23 7l-7 5 7 5V7z" fill="currentColor"/>
                  <rect x="1" y="5" width="15" height="14" rx="2" fill="currentColor"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Match actions */}
          <div className="phone-actions">
            <div className="phone-action-btn phone-action-btn--pass">✕</div>
            <div className="phone-action-btn phone-action-btn--like">♥</div>
            <div className="phone-action-btn phone-action-btn--boost">⚡</div>
          </div>
        </div>

        {/* Phone notch */}
        <div className="phone-notch" />
        {/* Phone home indicator */}
        <div className="phone-home-indicator" />
      </motion.div>
    </motion.div>
  )
}

/* ── Main Hero Section ── */
export default function Hero() {
  const [inputValue, setInputValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [inputFocused, setInputFocused] = useState(false)

  const fireConfetti = () => {
    const count = 200
    const defaults = { origin: { y: 0.6 } }
    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        colors: ['#FF968A', '#C679E3', '#E879A0', '#DC7FC2', '#F8F8FF'],
      })
    }
    fire(0.25, { spread: 26, startVelocity: 55 })
    fire(0.2, { spread: 60 })
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 120, startVelocity: 45 })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    setSubmitted(true)
    fireConfetti()
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  }

  return (
    <section className="hero" id="home">
      <Aurora />

      {/* Radial mesh gradients */}
      <div className="hero__mesh hero__mesh--1" aria-hidden="true" />
      <div className="hero__mesh hero__mesh--2" aria-hidden="true" />

      <div className="container hero__container">
        {/* Left: Text & CTA */}
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="hero__badge">
            <span className="hero__badge-dot" />
            COMING SOON · EARLY ACCESS
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="hero__headline">
            Beyond the Swipe.<br />
            <span className="gradient-text">Live the Vibe.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={itemVariants} className="hero__sub">
            Real people. 100% selfie-verified profiles. Seamless in-app HD video dates—before you ever meet in person.
          </motion.p>

          {/* Input CTA */}
          <motion.div variants={itemVariants} id="hero-cta">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  className={`hero__form ${inputFocused ? 'hero__form--focused' : ''}`}
                  onSubmit={handleSubmit}
                  key="form"
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="text"
                    placeholder="Enter your email or phone"
                    className="hero__input"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    id="waitlist-input"
                    aria-label="Email or phone for waitlist"
                  />
                  <motion.button
                    type="submit"
                    className="hero__submit-btn"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    id="reserve-btn"
                  >
                    Reserve Your Spot
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  className="hero__success"
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="hero__success-icon">✓</div>
                  <div>
                    <p className="hero__success-title">You're on the list! 🎉</p>
                    <p className="hero__success-sub">We'll notify you the moment Vivr goes live.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={itemVariants} className="hero__proof">
            <div className="hero__proof-avatars">
              {['#FF968A', '#C679E3', '#E879A0', '#DC7FC2'].map((c, i) => (
                <div key={i} className="hero__proof-avatar" style={{ background: `radial-gradient(circle, ${c}, ${c}88)`, marginLeft: i === 0 ? 0 : -10 }} />
              ))}
            </div>
            <span>2,400+ people already on the waitlist</span>
          </motion.div>
        </motion.div>

        {/* Right: 3D Phone Mockup */}
        <PhoneMockup />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  )
}
