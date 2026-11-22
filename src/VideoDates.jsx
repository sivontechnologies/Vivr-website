import { motion } from 'framer-motion'
import './VideoDates.css'

const videoFeatures = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M23 7l-7 5 7 5V7z" fill="url(#vf1)"/>
        <rect x="1" y="5" width="15" height="14" rx="2" fill="url(#vf1)" opacity="0.8"/>
        <defs><linearGradient id="vf1" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#FF968A"/><stop offset="100%" stopColor="#C679E3"/></linearGradient></defs>
      </svg>
    ),
    title: 'Crystal HD Quality',
    desc: 'Full 1080p video with adaptive streaming so your date always looks perfect.'
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="url(#vf2)" strokeWidth="2" strokeLinecap="round"/>
        <defs><linearGradient id="vf2" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#FF968A"/><stop offset="100%" stopColor="#C679E3"/></linearGradient></defs>
      </svg>
    ),
    title: 'Zero Third-Party Apps',
    desc: 'No Zoom, no Meet. Video happens right inside Vivr — private, secure, seamless.'
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="url(#vf3)" strokeWidth="2"/>
        <path d="M12 6v6l4 2" stroke="url(#vf3)" strokeWidth="2" strokeLinecap="round"/>
        <defs><linearGradient id="vf3" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#FF968A"/><stop offset="100%" stopColor="#C679E3"/></linearGradient></defs>
      </svg>
    ),
    title: 'Date at Your Pace',
    desc: 'Request a Vivr Video Date anytime. No pressure — both must agree before it starts.'
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="url(#vf4)" strokeWidth="2" strokeLinecap="round"/>
        <defs><linearGradient id="vf4" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#FF968A"/><stop offset="100%" stopColor="#C679E3"/></linearGradient></defs>
      </svg>
    ),
    title: 'Feel Real Chemistry',
    desc: 'Laugh, talk, vibe — all before meeting IRL. 88% of users prefer video-first dating.'
  },
]

function VideoCallMockup() {
  return (
    <div className="vd__mockup">
      {/* Main video frame */}
      <div className="vd__main-video">
        <div className="vd__main-gradient" />
        {/* Person silhouette */}
        <div className="vd__person vd__person--main">
          <div className="vd__avatar-ring">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="rgba(255,255,255,0.15)"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="rgba(255,255,255,0.1)"/>
            </svg>
          </div>
          <span className="vd__person-name">Priya, 24 ✓</span>
          <span className="vd__person-loc">📍 Mumbai</span>
        </div>

        {/* Live badge */}
        <div className="vd__live-badge">
          <span className="vd__live-dot" />
          LIVE HD
        </div>

        {/* Duration */}
        <div className="vd__duration">12:34</div>

        {/* PiP self view */}
        <div className="vd__pip">
          <div className="vd__pip-gradient" />
          <span className="vd__pip-label">You</span>
        </div>
      </div>

      {/* Waveform bar */}
      <div className="vd__wave-row">
        {[5, 9, 6, 13, 8, 15, 7, 11, 5, 14, 9, 6, 12, 8, 10].map((h, i) => (
          <motion.div
            key={i}
            className="vd__wbar"
            animate={{ height: [`${h}px`, `${h * 2.2}px`, `${h}px`] }}
            transition={{ duration: 0.7 + i * 0.08, repeat: Infinity, ease: 'easeInOut', delay: i * 0.06 }}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="vd__controls">
        <div className="vd__ctrl vd__ctrl--mute">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/>
            <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <div className="vd__ctrl vd__ctrl--video">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 7l-7 5 7 5V7z"/>
            <rect x="1" y="5" width="15" height="14" rx="2" fill="currentColor"/>
          </svg>
        </div>
        <div className="vd__ctrl vd__ctrl--end">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .82h3a2 2 0 012 1.72c.127 1.07.36 2.12.7 3.12a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.14-1.14a2 2 0 012.11-.45c1 .34 2.05.573 3.12.7a2 2 0 011.72 2.01z"/>
          </svg>
        </div>
        <div className="vd__ctrl vd__ctrl--effects">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" fill="url(#starGrad)"/>
            <defs><linearGradient id="starGrad" x1="0" y1="0" x2="24" y2="24"><stop offset="0%" stopColor="#FF968A"/><stop offset="100%" stopColor="#C679E3"/></linearGradient></defs>
          </svg>
        </div>
      </div>

      {/* Floating message */}
      <motion.div
        className="vd__float-msg"
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="vd__msg-emoji">💜</span>
        <span>She liked your vibe!</span>
      </motion.div>
    </div>
  )
}

export default function VideoDates() {
  return (
    <section className="vd" id="video-dates" aria-labelledby="vd-heading">
      <div className="vd__bg-mesh" aria-hidden="true" />

      <div className="container vd__container">
        {/* Left: mockup */}
        <motion.div
          className="vd__mockup-wrap"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <VideoCallMockup />
          {/* Glow behind mockup */}
          <div className="vd__mockup-glow" aria-hidden="true" />
        </motion.div>

        {/* Right: content */}
        <motion.div
          className="vd__content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="vd__eyebrow">Video Dates</span>
          <h2 id="vd-heading" className="vd__heading">
            Skip the small talk.<br />
            <span className="gradient-text">Feel it first.</span>
          </h2>
          <p className="vd__sub">
            Vivr's built-in HD Video Dates let you experience real chemistry before meeting in person. No awkward first dates — only intentional connections.
          </p>

          <div className="vd__features">
            {videoFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                className="vd__feature glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 6 }}
              >
                <div className="vd__feature-icon">{f.icon}</div>
                <div>
                  <div className="vd__feature-title">{f.title}</div>
                  <div className="vd__feature-desc">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#hero-cta"
            className="vd__cta"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            id="vd-cta-btn"
          >
            Join & Get Video Access →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
