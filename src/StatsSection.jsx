import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './StatsSection.css'

function CountUp({ target, suffix = '', prefix = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {prefix}{target}{suffix}
    </motion.span>
  )
}

const stats = [
  {
    value: '2,400',
    suffix: '+',
    label: 'On the Waitlist',
    sub: 'People already waiting to vibe',
    icon: '🚀',
    color: '#FF968A'
  },
  {
    value: '100',
    suffix: '%',
    label: 'Selfie Verified',
    sub: 'Zero unverified profiles',
    icon: '✓',
    color: '#4ade80'
  },
  {
    value: '12',
    suffix: '+',
    label: 'Cities at Launch',
    sub: 'Starting across India',
    icon: '📍',
    color: '#C679E3'
  },
  {
    value: 'HD',
    suffix: '',
    label: 'Video Quality',
    sub: 'Crystal-clear video dates',
    icon: '🎥',
    color: '#DC7FC2'
  }
]

export default function StatsSection() {
  return (
    <section className="stats" aria-label="Vivr statistics">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stats__card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="stats__icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stats__number" style={{ color: stat.color }}>
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="stats__label">{stat.label}</div>
              <div className="stats__sub">{stat.sub}</div>
              {/* Glow dot */}
              <div className="stats__glow" style={{ background: stat.color }} />
            </motion.div>
          ))}
        </div>

        {/* Scrolling cities ticker */}
        <motion.div
          className="stats__ticker"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="stats__ticker-label">Launching in</span>
          <div className="stats__ticker-track">
            <div className="stats__ticker-inner">
              {['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Surat', 'Lucknow', 'Chandigarh',
                'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Surat', 'Lucknow', 'Chandigarh'
              ].map((city, i) => (
                <span key={i} className="stats__city">
                  <span className="stats__city-dot" />
                  {city}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
