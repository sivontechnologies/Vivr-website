import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import './AppBanner.css'

const appFeatures = [
  { icon: '🛡️', text: 'AI Selfie Verification', desc: 'Zero catfish, zero fakes' },
  { icon: '🎥', text: 'HD In-App Video Dates', desc: 'Feel the chemistry first' },
  { icon: '🔒', text: 'End-to-End Encrypted', desc: 'Your privacy is sacred' },
  { icon: '⚡', text: 'Instant Match Alerts', desc: 'Never miss a connection' },
  { icon: '📍', text: 'Proximity Discovery', desc: 'Real people near you' },
  { icon: '❤️', text: 'Intentional Matching', desc: 'Quality over quantity' },
]

export default function AppBanner() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#FF968A', '#C679E3', '#E879A0', '#fff'],
    })
  }

  return (
    <section className="appbanner" aria-label="Get early access to Vivr">
      {/* Ambient glows */}
      <div className="appbanner__glow appbanner__glow--left" aria-hidden="true" />
      <div className="appbanner__glow appbanner__glow--right" aria-hidden="true" />

      <div className="container">
        {/* Top eyebrow */}
        <motion.div
          className="appbanner__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="appbanner__eye-dot" />
          App Launching Soon
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="appbanner__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Your next real connection<br />
          is one <span className="gradient-text">tap away.</span>
        </motion.h2>

        <motion.p
          className="appbanner__sub"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          Vivr is coming to iOS and Android. Be first in line — reserve your spot and experience dating that's actually worth your time.
        </motion.p>

        {/* CTA Input */}
        <motion.div
          className="appbanner__cta-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.form
                key="form"
                className="appbanner__form"
                onSubmit={handleSubmit}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <input
                  type="text"
                  placeholder="Enter your email or phone number"
                  className="appbanner__input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  id="appbanner-input"
                  aria-label="Email or phone for Vivr waitlist"
                />
                <motion.button
                  type="submit"
                  className="appbanner__btn"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  id="appbanner-submit"
                >
                  <span>Notify Me at Launch</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="appbanner__success"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="appbanner__success-icon">🎉</div>
                <div>
                  <p className="appbanner__success-title">You're in! We'll notify you at launch.</p>
                  <p className="appbanner__success-sub">Get ready to vibe — Vivr is coming soon.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Store badges */}
          <div className="appbanner__stores">
            <motion.div
              className="appbanner__store-btn"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div>
                <div className="appbanner__store-sub">Coming to</div>
                <div className="appbanner__store-name">App Store</div>
              </div>
            </motion.div>
            <motion.div
              className="appbanner__store-btn"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.25.99.21l12.4-12.4-2.57-2.57-10.82 14.76zM20.9 10.52l-3.1-1.77-2.9 2.9 2.9 2.9 3.12-1.78c.89-.51.89-1.74-.02-2.25zM2.14.37C1.84.73 1.67 1.26 1.67 1.95v20.1c0 .69.17 1.22.48 1.57l.09.08 11.26-11.26v-.27L2.23.29l-.09.08zM14.57 8.42l-2.86-2.86L.19.49C.56.26.98.21 1.38.44l13.19 7.98z"/>
              </svg>
              <div>
                <div className="appbanner__store-sub">Coming to</div>
                <div className="appbanner__store-name">Google Play</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          className="appbanner__features"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {appFeatures.map((f, i) => (
            <motion.div
              key={f.text}
              className="appbanner__feature"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.03 }}
            >
              <div className="appbanner__feature-icon">{f.icon}</div>
              <div>
                <div className="appbanner__feature-name">{f.text}</div>
                <div className="appbanner__feature-desc">{f.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom trust line */}
        <motion.div
          className="appbanner__trust"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span>🔒 Your data is private & secure</span>
          <span className="appbanner__trust-dot">·</span>
          <span>✦ No spam, ever</span>
          <span className="appbanner__trust-dot">·</span>
          <span>📲 Available on iOS & Android</span>
        </motion.div>
      </div>
    </section>
  )
}
