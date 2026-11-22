import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './BentoFeatures.css'

const features = [
  {
    id: 'verified',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="url(#grad1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="grad1" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#FF968A"/>
            <stop offset="100%" stopColor="#C679E3"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    tag: 'Zero Catfish',
    title: '100% Selfie Verified',
    desc: 'Every profile is verified with a real-time selfie check using advanced AI face matching. No filters, no fakes, no catfishing — ever.',
    highlight: 'verified',
    size: 'large',
    extra: (
      <div className="bento__verify-anim">
        <div className="bento__face-ring">
          <div className="bento__face-scan" />
          <div className="bento__face-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        <motion.div
          className="bento__verify-badge"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Verified Real
        </motion.div>
      </div>
    )
  },
  {
    id: 'video',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M23 7l-7 5 7 5V7z" fill="url(#grad2)"/>
        <rect x="1" y="5" width="15" height="14" rx="2" fill="url(#grad2)" opacity="0.8"/>
        <defs>
          <linearGradient id="grad2" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#FF968A"/>
            <stop offset="100%" stopColor="#C679E3"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    tag: 'In-App',
    title: 'HD Video Dates',
    desc: 'Feel the chemistry before meeting in person. Crystal-clear video calls built right into the app — no third-party apps needed.',
    highlight: 'video',
    size: 'small',
    extra: (
      <div className="bento__waveform">
        {[4, 8, 6, 12, 7, 10, 5, 9, 11, 6, 8, 4].map((h, i) => (
          <motion.div
            key={i}
            className="bento__wave-bar"
            animate={{ height: [`${h * 2}px`, `${h * 4}px`, `${h * 2}px`] }}
            transition={{ duration: 0.7 + i * 0.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
          />
        ))}
      </div>
    )
  },
  {
    id: 'safety',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="url(#grad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="grad3" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#FF968A"/>
            <stop offset="100%" stopColor="#C679E3"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    tag: 'Privacy First',
    title: 'Intentional & Safe',
    desc: 'End-to-end encrypted messages, granular privacy controls, and instant one-tap block & report. Your safety is our architecture.',
    highlight: 'safety',
    size: 'small',
    extra: (
      <div className="bento__shield-anim">
        <div className="bento__shield-ring bento__shield-ring--1" />
        <div className="bento__shield-ring bento__shield-ring--2" />
        <div className="bento__shield-ring bento__shield-ring--3" />
        <div className="bento__shield-core">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(198,121,227,0.4)" stroke="rgba(198,121,227,0.8)" strokeWidth="1.5"/>
          </svg>
        </div>
      </div>
    )
  }
]

function BentoCard({ feature, index }) {
  const ref = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={ref}
      className={`bento__card bento__card--${feature.size} bento__card--${feature.id}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      id={`bento-card-${feature.id}`}
    >
      {/* Spotlight border effect */}
      {isHovered && (
        <div
          className="bento__spotlight"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(198,121,227,0.12), transparent 60%)`,
          }}
        />
      )}
      {/* Border glow on hover */}
      <div
        className="bento__border-glow"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(198,121,227,0.4), transparent 60%)`,
        }}
      />

      <div className="bento__content">
        <div className="bento__top">
          <div className="bento__icon">{feature.icon}</div>
          <span className="bento__tag">{feature.tag}</span>
        </div>
        <div className="bento__text">
          <h3 className="bento__title gradient-text">{feature.title}</h3>
          <p className="bento__desc">{feature.desc}</p>
        </div>
        {feature.extra && (
          <div className="bento__extra">{feature.extra}</div>
        )}
      </div>
    </motion.div>
  )
}

export default function BentoFeatures() {
  return (
    <section className="bento" id="safety" aria-labelledby="bento-heading">
      <div className="container">
        <motion.div
          className="bento__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="bento__eyebrow">Why Choose Vivr</span>
          <h2 id="bento-heading" className="bento__heading">
            Dating, <span className="gradient-text">Reinvented.</span>
          </h2>
          <p className="bento__subheading">
            Built from the ground up to be safer, realer, and more intentional than anything you've tried before.
          </p>
        </motion.div>

        <div className="bento__grid">
          {features.map((feature, i) => (
            <BentoCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
