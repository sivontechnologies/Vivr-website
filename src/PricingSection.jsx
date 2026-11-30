import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Free (After 3-Day Trial)',
    price: '₹0',
    period: '/ month',
    badge: '3-DAY CLUB TRIAL INCLUDED',
    accent: 'rgba(255,255,255,0.65)',
    description:
      'Selfie verification is always free. Get a real taste of blind voice calls and intentional chats before upgrading.',
    perks: [
      'Live Selfie Verification (Always Free)',
      'Standard queue in 24-Hour Active Pool',
      '2 Blind Voice Calls / day (3-min sessions)',
      'Max 2 Active Chats at a time',
      'Blurred "Who Caught Your Vibe" preview',
      '1 Rewind / day & limited HD Video Dates',
    ],
    cta: 'Download Vivr',
    to: '/contact',
    featured: false,
  },
  {
    name: 'Vivr Club',
    price: '₹199',
    period: '/ month',
    subPrice: 'Or ₹449 for 3 months (Save 25%)',
    badge: 'MOST POPULAR',
    accent: 'var(--accent-primary)',
    description:
      'For active daters who want unblurred Sparks, unlimited blind calls, and up to 8 active conversations.',
    perks: [
      'Free Selfie Verification + Club Badge',
      'Priority placement in 24-Hour Active Pool',
      'Unlimited 3-Min Blind Voice Calls / day',
      'Up to 8 Active Chats at a time',
      'Full unblurred "Who Caught Your Vibe" list',
      'Unlimited Rewinds & unlocked HD Video Dates',
    ],
    cta: 'Get Vivr Club',
    to: '/contact',
    featured: true,
  },
  {
    name: 'Vivr VIP Club',
    price: '₹699',
    period: '/ month',
    badge: 'VIP SPOTLIGHT',
    accent: '#F43F5E',
    description:
      'Maximum visibility, strict mutual interest filtering, and direct priority HD Video Dates.',
    perks: [
      'Free Selfie Verification + VIP Badge',
      'Top-of-queue placement + VIP Spotlight',
      'Unlimited Blind Calls + Instant Reconnect',
      'Up to 15 Active Chats at a time',
      'Strict Interest Filter (mutual match rule)',
      'Priority Alerts & Direct HD Video Dates',
    ],
    cta: 'Get Vivr VIP',
    to: '/contact',
    featured: false,
  },
]

const matrixRows = [
  ['Profile & Selfie Verification', 'Yes (Free)', 'Yes + Club Badge', 'Yes + VIP Badge'],
  ['24-Hour Active Pool', 'Standard queue', 'Priority placement', 'Top-of-queue + Spotlight'],
  ['3-Min Blind Voice Calls', '2 calls / day', 'Unlimited / day', 'Unlimited + Instant Reconnect'],
  ['Active Chats', 'Max 2 chats', 'Up to 8 chats', 'Up to 15 chats'],
  ['Who Caught Your Vibe', 'Blurred preview', 'Full unblurred list', 'Full list + Priority Alerts'],
  ['Interest / Gender Filter', 'Standard pool', 'Basic preference', 'Strict Interest Filter'],
  ['Rewind (Last Skip)', '1 per day', 'Unlimited Rewind', 'Unlimited Rewind'],
  ['HD Video Dates', 'After mutual vibe', 'Unlocked with matches', 'Direct / Priority HD Date'],
]

export default function PricingSection() {
  return (
    <section
      id="pricing"
      style={{
        padding: '120px 0 96px',
        position: 'relative',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 52px' }}
        >
          <span className="page-hero__eyebrow">VIVR MEMBERSHIP & PRICING</span>
          <h1
            style={{
              fontSize: 'clamp(30px, 4.5vw, 48px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              margin: '12px 0 14px',
            }}
          >
            Real connections,{' '}
            <span className="gradient-text">zero fake profiles.</span>
          </h1>
          <p style={{ opacity: 0.78, fontSize: 16, lineHeight: 1.6 }}>
            Selfie verification is always free on Vivr by Sivon Technologies. Start free with
            2 active chats and 2 daily blind calls, or upgrade anytime to Vivr Club (₹199/mo or
            ₹449/3-mo) or Vivr VIP Club (₹699/mo).
          </p>
        </motion.div>

        {/* 3 Tier Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
            maxWidth: 1080,
            margin: '0 auto 56px',
          }}
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              className="page-section-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              style={{
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: plan.featured
                  ? '1px solid rgba(168, 85, 247, 0.55)'
                  : undefined,
                boxShadow: plan.featured
                  ? '0 24px 60px rgba(124, 58, 237, 0.16)'
                  : undefined,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-block',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'rgba(168, 85, 247, 0.14)',
                    color: plan.accent,
                    marginBottom: 12,
                  }}
                >
                  {plan.badge}
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                  {plan.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 40, fontWeight: 800 }}>{plan.price}</span>
                  <span style={{ opacity: 0.65, fontSize: 14 }}>{plan.period}</span>
                </div>
                {plan.subPrice && (
                  <div
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                      marginBottom: 12,
                    }}
                  >
                    {plan.subPrice}
                  </div>
                )}
                <p style={{ opacity: 0.78, fontSize: 14, lineHeight: 1.55, marginBottom: 20 }}>
                  {plan.description}
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 26px',
                    display: 'grid',
                    gap: 10,
                  }}
                >
                  {plan.perks.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        fontSize: 14,
                        lineHeight: 1.45,
                      }}
                    >
                      <span style={{ color: '#22C55E', fontWeight: 800 }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={plan.to}
                className={plan.featured ? 'navbar__cta' : ''}
                style={{
                  display: 'inline-flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  padding: '13px 20px',
                  borderRadius: 12,
                  border: plan.featured ? 'none' : '1px solid var(--border-color)',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <span>{plan.cta}</span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Full Feature Matrix Table */}
        <motion.div
          className="page-section-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 1080, margin: '0 auto', padding: 28, overflowX: 'auto' }}
        >
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 18 }}>
            Feature Comparison Matrix
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '12px 10px' }}>Feature</th>
                <th style={{ padding: '12px 10px' }}>Free (After 3-Day Trial)</th>
                <th style={{ padding: '12px 10px', color: 'var(--accent-primary)' }}>
                  Vivr Club (₹199/mo · ₹449/3mo)
                </th>
                <th style={{ padding: '12px 10px', color: '#F43F5E' }}>
                  Vivr VIP Club (₹699/mo)
                </th>
              </tr>
            </thead>
            <tbody>
              {matrixRows.map(([feat, freeVal, clubVal, vipVal]) => (
                <tr key={feat} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <td style={{ padding: '12px 10px', fontWeight: 600 }}>{feat}</td>
                  <td style={{ padding: '12px 10px', opacity: 0.75 }}>{freeVal}</td>
                  <td style={{ padding: '12px 10px', fontWeight: 600 }}>{clubVal}</td>
                  <td style={{ padding: '12px 10px', fontWeight: 600 }}>{vipVal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
