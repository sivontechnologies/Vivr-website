import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const verifiedBenefits = [
  '100% Live Selfie-Verified Trust Badge & weekly liveness shield',
  'Full access to the 24-Hour Verified Active Pool',
  'Unlimited 3-Minute Blind Vibe Rooms & Mutual Video Reveals',
  'In-App HD Video Dates & Shareable Vibe Compatibility Cards',
  '3 Intentional Chat Slots with 6-hour seen auto-delete privacy',
  'Priority support & curated partner cafe date perks',
]

export default function PricingSection() {
  return (
    <section
      id="pricing"
      style={{
        padding: '96px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}
        >
          <span className="page-hero__eyebrow">TRANSPARENT MEMBERSHIP</span>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              margin: '12px 0 14px',
            }}
          >
            Real connections,{' '}
            <span className="gradient-text">zero fake profiles.</span>
          </h2>
          <p style={{ opacity: 0.78, fontSize: 16, lineHeight: 1.6 }}>
            Vivr by Sivon Technologies keeps bots and catfish accounts out through
            mandatory selfie verification and a transparent monthly verified membership.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
            maxWidth: 880,
            margin: '0 auto',
          }}
        >
          {/* Free Explorer Tier */}
          <motion.div
            className="page-section-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  opacity: 0.7,
                  marginBottom: 8,
                }}
              >
                Vivr Explorer
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 38, fontWeight: 800 }}>₹0</span>
                <span style={{ opacity: 0.65, fontSize: 14 }}>/ month</span>
              </div>
              <p style={{ opacity: 0.78, fontSize: 14, lineHeight: 1.55, marginBottom: 22 }}>
                Create your account, browse the verified discovery preview, and explore how Vivr works.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10, fontSize: 14 }}>
                <li>✓ Account creation & onboarding preview</li>
                <li>✓ Discovery feed preview</li>
                <li>✓ Safety, Privacy & 3-Slot Chat framework</li>
              </ul>
            </div>

            <a
              href="#hero-cta"
              style={{
                marginTop: 28,
                display: 'inline-block',
                textAlign: 'center',
                padding: '13px 20px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                textDecoration: 'none',
                color: 'inherit',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Get Started Free
            </a>
          </motion.div>

          {/* Vivr Verified Membership — ₹499/month */}
          <motion.div
            className="page-section-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            style={{
              padding: 32,
              border: '1px solid rgba(255, 110, 150, 0.55)',
              boxShadow: '0 20px 60px rgba(198, 121, 227, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#FF968A',
                  }}
                >
                  Vivr Verified Membership
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #FF968A, #C679E3)',
                    color: '#0B0B0F',
                  }}
                >
                  MOST POPULAR
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                <span style={{ fontSize: 42, fontWeight: 800 }}>₹499</span>
                <span style={{ opacity: 0.72, fontSize: 14 }}>/ month (incl. taxes)</span>
              </div>
              <p style={{ opacity: 0.82, fontSize: 14, lineHeight: 1.55, marginBottom: 22 }}>
                Unlock full verified dating access: live selfie verification badge, Blind Vibe audio rooms, HD Video Dates, and intentional 1-on-1 chats.
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10, fontSize: 14 }}>
                {verifiedBenefits.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: 28 }}>
              <a
                href="#hero-cta"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '14px 22px',
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #FF6B9E, #9E4BFF)',
                  color: '#0B0B0F',
                  textDecoration: 'none',
                  fontWeight: 800,
                  fontSize: 14.5,
                }}
              >
                Verify Profile • ₹499/month
              </a>
              <p style={{ fontSize: 12, opacity: 0.68, textAlign: 'center', marginTop: 10 }}>
                Billed monthly by Sivon Technologies. Cancel anytime. See{' '}
                <Link to="/refund-policy" style={{ color: '#FF968A', textDecoration: 'underline' }}>
                  Refund & Cancellation Policy
                </Link>
                .
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
