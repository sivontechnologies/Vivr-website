import { motion } from 'framer-motion'
import PageLayout from './PageLayout'

const sections = [
  {
    title: 'Acceptance of Terms',
    icon: '📝',
    content: 'By creating a Vivr account or using any part of our service, you agree to be bound by these Terms of Service. If you do not agree, please do not use Vivr. These terms apply to all users, including visitors, registered users, and beta testers.'
  },
  {
    title: 'Eligibility',
    icon: '🔞',
    items: [
      'You must be at least 18 years of age to use Vivr.',
      'You must be a legal resident of India or an eligible country at launch.',
      'You may not create an account on behalf of another person.',
      'Accounts are personal and non-transferable.',
      'By registering, you confirm all information provided is accurate and truthful.',
    ]
  },
  {
    title: 'Your Account & Responsibilities',
    icon: '👤',
    items: [
      'You are responsible for maintaining the confidentiality of your login credentials.',
      'You must complete selfie verification to access full features — impersonation is strictly prohibited.',
      'You may not use Vivr for commercial solicitation, spam, or advertising.',
      'You are solely responsible for all activity that occurs under your account.',
      'Report any unauthorized access to support@vivr.in immediately.',
    ]
  },
  {
    title: 'Prohibited Conduct',
    icon: '🚫',
    items: [
      'Harassment, abuse, threats, or discriminatory language of any kind.',
      'Sharing explicit, violent, or sexually inappropriate content without consent.',
      'Creating fake profiles or misrepresenting your identity or age.',
      'Using the app to solicit money, gifts, or personal information from others.',
      'Reverse engineering, scraping, or attempting to access Vivr\'s systems.',
      'Any conduct that violates Indian law or applicable international law.',
    ]
  },
  {
    title: 'Video Dates & Calls',
    icon: '🎥',
    items: [
      'Video calls are encrypted and not recorded by Vivr.',
      'Recording, screenshotting, or sharing call content without consent is prohibited.',
      'Both parties must mutually agree before a Video Date begins.',
      'Inappropriate behaviour during calls will result in immediate account suspension.',
    ]
  },
  {
    title: 'Termination',
    icon: '⛔',
    content: 'Vivr reserves the right to suspend or permanently terminate accounts that violate these terms, engage in harmful behaviour, or are flagged by our safety systems. You may also delete your account at any time from app settings. Upon deletion, all personal data is purged within 30 days.'
  },
  {
    title: 'Limitation of Liability',
    icon: '⚖️',
    content: 'Vivr is a platform that facilitates connections but does not guarantee the accuracy of user profiles beyond verification status. We are not liable for interactions, meetings, or outcomes that arise from use of the app. Use good judgment and prioritize your personal safety at all times.'
  },
  {
    title: 'Governing Law',
    icon: '🏛️',
    content: 'These Terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka. For consumer grievances, contact our Grievance Officer at legal@vivr.in within 30 days of the incident.'
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] } })
}

export default function TermsOfService() {
  return (
    <PageLayout
      eyebrow="Legal · Terms"
      title="Terms of Service"
      subtitle="Clear, honest rules that protect everyone on Vivr — you, your matches, and the community we're building together."
      accentColor="rgba(255,150,138,0.2)"
    >
      <div className="page-updated">
        📅 Last updated: November 2026 · Version 1.0
      </div>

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
          {section.content && <p>{section.content}</p>}
          {section.items && (
            <ul>
              {section.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}

      <motion.div
        className="page-section-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderColor: 'rgba(255,150,138,0.2)' }}
      >
        <h3><span style={{ fontSize: 20 }}>📮</span> Questions About These Terms?</h3>
        <p>
          Reach our legal team at{' '}
          <a href="mailto:legal@vivr.in" style={{ color: 'var(--accent-rose)', fontWeight: 600 }}>legal@vivr.in</a>.
          We aim to respond within 5 business days.
        </p>
      </motion.div>
    </PageLayout>
  )
}
