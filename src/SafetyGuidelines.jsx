import { motion } from 'framer-motion'
import PageLayout from './PageLayout'

const tips = [
  {
    icon: '📸',
    color: '#FF968A',
    title: 'Selfie Verification is Mandatory',
    desc: 'Every Vivr user must verify their identity with a real-time selfie before accessing any features. Our AI ensures the selfie matches your profile photos — no filters, no edits allowed during verification.',
    badge: 'Core Feature'
  },
  {
    icon: '🎥',
    color: '#C679E3',
    title: 'Video Date Before Meeting IRL',
    desc: 'We strongly recommend completing at least one Vivr HD Video Date before agreeing to meet someone in person. Seeing someone live reveals far more than photos ever could.',
    badge: 'Recommended'
  },
  {
    icon: '📍',
    color: '#DC7FC2',
    title: 'Never Share Your Exact Location',
    desc: 'Vivr shows approximate distance only — never your precise address. Never share your home address, workplace, or exact location with someone you\'ve only met online.',
    badge: 'Important'
  },
  {
    icon: '🔒',
    color: '#4ade80',
    title: 'Keep Conversations Inside Vivr',
    desc: 'Until you fully trust someone, keep all communication within the Vivr app. Our encrypted messaging protects you. Moving to external platforms removes these protections.',
    badge: 'Smart Practice'
  },
  {
    icon: '🚨',
    color: '#ef4444',
    title: 'Report & Block Instantly',
    desc: 'See something that makes you uncomfortable? One tap to block and report. Our safety team reviews all reports within 24 hours. Serious violations result in permanent bans.',
    badge: 'Always Available'
  },
  {
    icon: '💬',
    color: '#FF968A',
    title: 'Trust Your Gut',
    desc: 'If a conversation feels off — pressure, requests for money, oversharing personal info too soon — that\'s a red flag. You can unmatch or block at any time, no explanation needed.',
    badge: 'Gut Check'
  },
  {
    icon: '🤝',
    color: '#C679E3',
    title: 'First Meetings — Public Places Only',
    desc: 'When you decide to meet in person, always choose a busy, public location. Tell a friend where you\'re going and who you\'re meeting. Never let your date know your home address on a first meeting.',
    badge: 'Real World'
  },
  {
    icon: '🛡️',
    color: '#DC7FC2',
    title: 'Emergency Safety Controls',
    desc: 'Vivr includes an in-app Emergency Mode — one press alerts your chosen emergency contact with your location. We also integrate with Dial 100 for immediate police assistance.',
    badge: 'Emergency'
  },
]

const emergencyContacts = [
  { name: 'Vivr Safety Team', value: 'safety@vivr.in', icon: '✉️' },
  { name: 'Local Police / Emergency', value: 'Dial your country\'s emergency number (e.g. 911, 999, 112, 100)', icon: '🚨' },
  { name: 'International SOS', value: '+91 22 4283 8383', icon: '🌍' },
  { name: 'Cyber Crime / Fraud', value: 'Report to your national cybercrime authority', icon: '💻' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } })
}

export default function SafetyGuidelines() {
  return (
    <PageLayout
      eyebrow="Safety · Community"
      title="Safety Guidelines"
      subtitle="Your safety is non-negotiable. Vivr is built with protection as a first principle — here's how we keep you safe, and how you can protect yourself."
      accentColor="rgba(74,222,128,0.15)"
    >
      <div className="page-updated">
        📅 Last updated: November 2026 · Community Safety v1.0
      </div>

      {/* Safety commitment card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(135deg, rgba(74,222,128,0.07), rgba(198,121,227,0.05))',
          border: '1px solid rgba(74,222,128,0.2)',
          borderRadius: 20,
          padding: '28px 32px',
          marginBottom: 40,
        }}
      >
        <p style={{ fontSize: '1rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
          Vivr's <strong style={{ color: '#4ade80' }}>100% Selfie Verification</strong> means every person you interact with has been confirmed real and human. But technology alone isn't enough — safety is a shared responsibility. These guidelines help you date confidently and protect your wellbeing.
        </p>
      </motion.div>

      {/* Safety tips grid */}
      <div className="safety-grid">
        {tips.map((tip, i) => (
          <motion.div
            key={tip.title}
            className="page-section-card safety-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{ '--tip-color': tip.color }}
          >
            <div className="safety-card__top">
              <div className="safety-card__icon" style={{ background: `${tip.color}18`, border: `1px solid ${tip.color}30` }}>
                <span style={{ fontSize: 24 }}>{tip.icon}</span>
              </div>
              <span className="safety-card__badge" style={{ color: tip.color, background: `${tip.color}15`, border: `1px solid ${tip.color}25` }}>
                {tip.badge}
              </span>
            </div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: 10 }}>{tip.title}</h3>
            <p>{tip.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Emergency contacts */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(135deg, rgba(239,68,68,0.06), rgba(255,150,138,0.04))',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 20,
          padding: '32px',
          marginTop: 8,
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 24 }}>
          🚨 Emergency Contacts
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {emergencyContacts.map((c) => (
            <div key={c.name} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px 18px' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{c.icon}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{c.name}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#ef4444' }}>{c.value}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <style>{`
        .safety-grid {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 20px;
        }
        .safety-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .safety-card__icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .safety-card__badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 20px;
        }
      `}</style>
    </PageLayout>
  )
}
