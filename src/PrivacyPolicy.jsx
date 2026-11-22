import { motion } from 'framer-motion'
import PageLayout from './PageLayout'

const sections = [
  {
    title: 'Information We Collect',
    icon: '📋',
    items: [
      'Profile details you provide: name, age, photos, bio, and preferences.',
      'Selfie verification images — processed locally on-device and never stored permanently.',
      'Usage data: how you interact with matches, video calls, and app features.',
      'Device information: device type, OS version, and push notification tokens.',
      'Location data (approximate only, never precise GPS without explicit permission).',
    ]
  },
  {
    title: 'How We Use Your Data',
    icon: '⚙️',
    items: [
      'To power verification, matching, and HD Video Date features.',
      'To personalise your feed and improve match quality over time.',
      'To send safety alerts, match notifications, and product updates.',
      'To detect and prevent fraud, fake profiles, and harmful content.',
      'To comply with legal obligations under applicable laws.',
    ]
  },
  {
    title: 'Data Sharing',
    icon: '🔗',
    items: [
      'We never sell your personal data to third parties — ever.',
      'Limited, anonymised data may be shared with analytics partners.',
      'Service providers (cloud hosting, payment processors) operate under strict data agreements.',
      'Verification images are processed by our AI system and immediately discarded.',
      'Law enforcement requests are handled only with valid legal orders.',
    ]
  },
  {
    title: 'Your Rights',
    icon: '⚖️',
    items: [
      'Right to access: request a full copy of your personal data anytime.',
      'Right to deletion: permanently delete your account and all associated data.',
      'Right to correction: update or correct inaccurate personal information.',
      'Right to portability: export your data in a machine-readable format.',
      'Right to object: opt out of non-essential data processing at any time.',
    ]
  },
  {
    title: 'Data Security',
    icon: '🔒',
    items: [
      'All chats and video calls are end-to-end encrypted using industry-standard protocols.',
      'Your data is stored on servers in India, compliant with DPDP Act 2023.',
      'Regular security audits and penetration testing are conducted by third-party firms.',
      'Two-factor authentication is available and strongly encouraged.',
      'Breach notification within 72 hours if any incident occurs.',
    ]
  },
  {
    title: 'Cookies & Tracking',
    icon: '🍪',
    items: [
      'We use essential cookies only — no cross-site tracking or advertising cookies.',
      'Analytics cookies are anonymised and can be disabled in app settings.',
      'No third-party ad networks have access to your activity.',
    ]
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } })
}

export default function PrivacyPolicy() {
  return (
    <PageLayout
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      subtitle="Your trust is the foundation of Vivr. We handle your data with the same care we ask you to handle each other's hearts."
      accentColor="rgba(198,121,227,0.2)"
    >
      <div className="page-updated">
        📅 Last updated: November 2026 · Applies to Vivr app & vivr.in
      </div>

      {/* Intro highlight card */}
      <motion.div
        className="privacy-highlight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(135deg, rgba(198,121,227,0.08), rgba(255,150,138,0.05))',
          border: '1px solid rgba(198,121,227,0.2)',
          borderRadius: 20,
          padding: '28px 32px',
          marginBottom: 40,
        }}
      >
        <p style={{ fontSize: '1rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
          At Vivr, your privacy is not an afterthought — it's a core design principle. This policy explains clearly and honestly what data we collect, why we collect it, and how we protect it. We follow India's <strong style={{ color: 'var(--text-primary)' }}>Digital Personal Data Protection Act (DPDP) 2023</strong> and global best practices.
        </p>
      </motion.div>

      {sections.map((section, i) => (
        <motion.div
          key={section.title}
          className="page-section-card"
          custom={i}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <h3>
            <span style={{ fontSize: 20 }}>{section.icon}</span>
            {section.title}
          </h3>
          <ul>
            {section.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </motion.div>
      ))}

      {/* Contact card */}
      <motion.div
        className="page-section-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderColor: 'rgba(198,121,227,0.2)' }}
      >
        <h3><span style={{ fontSize: 20 }}>✉️</span> Contact Our Privacy Team</h3>
        <p>
          For any privacy-related requests, questions, or concerns, reach us at{' '}
          <a href="mailto:privacy@vivr.in" style={{ color: 'var(--accent-violet)', fontWeight: 600 }}>privacy@vivr.in</a>.
          We respond within 48 hours.
        </p>
      </motion.div>
    </PageLayout>
  )
}
