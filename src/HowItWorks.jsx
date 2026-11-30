import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './HowItWorks.css'

const steps = [
  {
    num: '01',
    title: 'Verify in Seconds',
    desc: 'Take a quick selfie to unlock your verified badge. Our AI confirms you\'re real, human, and exactly who you say you are — no fake profiles, guaranteed.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="url(#hw1)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="7" r="4" stroke="url(#hw1)" strokeWidth="2"/>
        <path d="M16 3.13a4 4 0 010 7.75" stroke="url(#hw1)" strokeWidth="2" strokeLinecap="round"/>
        <defs>
          <linearGradient id="hw1" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#FF968A"/>
            <stop offset="100%" stopColor="#C679E3"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#FF968A',
    id: 'step-verify'
  },
  {
    num: '02',
    title: 'Match with Intention',
    desc: 'Browse 100% verified profiles that match your vibe, interests, and intentions. Swipe thoughtfully, not mindlessly — quality over quantity, always.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="url(#hw2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="hw2" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#DC7FC2"/>
            <stop offset="100%" stopColor="#C679E3"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#DC7FC2',
    id: 'step-match'
  },
  {
    num: '03',
    title: 'Vibe on HD Video',
    desc: 'Skip awkward texts. Jump straight into a Vivr HD Video Date — feel the real chemistry, the real laugh, the real connection. Then decide if you want to meet IRL.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M23 7l-7 5 7 5V7z" fill="url(#hw3)" opacity="0.9"/>
        <rect x="1" y="5" width="15" height="14" rx="2" stroke="url(#hw3)" strokeWidth="2"/>
        <defs>
          <linearGradient id="hw3" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#C679E3"/>
            <stop offset="100%" stopColor="#FF968A"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#C679E3',
    id: 'step-vibe'
  }
]

function StepCard({ step, index }) {
  return (
    <motion.div
      className="hiw__step"
      id={step.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Number + connector */}
      <div className="hiw__step-left">
        <motion.div
          className="hiw__num-badge"
          whileInView={{ scale: [0.8, 1.05, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.18 + 0.2 }}
          style={{ '--step-color': step.color }}
        >
          {step.num}
        </motion.div>
        {index < steps.length - 1 && (
          <motion.div
            className="hiw__connector"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.18 + 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>

      {/* Content card */}
      <motion.div
        className="hiw__card glass-card"
        whileHover={{ x: 6, scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <div className="hiw__card-top">
          <div className="hiw__icon" style={{ '--step-color': step.color }}>
            {step.icon}
          </div>
          <div className="hiw__card-label" style={{ color: step.color }}>
            Step {step.num}
          </div>
        </div>
        <h3 className="hiw__card-title">{step.title}</h3>
        <p className="hiw__card-desc">{step.desc}</p>

        {/* Progress dots */}
        <div className="hiw__progress">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`hiw__dot ${i === index ? 'hiw__dot--active' : i < index ? 'hiw__dot--done' : ''}`}
              style={i === index ? { background: step.color } : {}}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HowItWorks() {
  return (
    <section className="hiw" id="vision" aria-labelledby="hiw-heading">
      {/* Background decoration */}
      <div className="hiw__bg-orb" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="hiw__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hiw__eyebrow">How It Works</span>
          <h2 id="hiw-heading" className="hiw__heading">
            Three Steps to <span className="gradient-text">Real Connections.</span>
          </h2>
          <p className="hiw__subheading">
            From selfie to spark — Vivr makes meaningful connections simple, safe, and genuine.
          </p>
        </motion.div>

        <div className="hiw__steps">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          className="hiw__cta-strip glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hiw__cta-text">
            <h3>Ready to experience real dating?</h3>
            <p>Explore Vivr memberships and verified connections.</p>
          </div>
          <motion.a
            href="/pricing"
            className="hiw__cta-btn"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            id="hiw-cta-btn"
          >
            View Plans →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
