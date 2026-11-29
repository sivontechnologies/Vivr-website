import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import vivrLogo from './assets/Logo.png'
import './Footer.css'

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/vivr.in',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    )
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com/vivr_in',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  }
]

const footerLinks = [
  { label: 'Pricing & Plans', to: '/pricing' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Refund & Cancellation Policy', to: '/refund-policy' },
  { label: 'Safety Guidelines', to: '/safety' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__divider" aria-hidden="true" />

      <div className="container">
        <div className="footer__main">
          {/* Brand */}
          <motion.div
            className="footer__brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="footer__logo">
              <img src={vivrLogo} alt="Vivr" className="footer__logo-img" />
            </div>
            <p className="footer__tagline">
              Beyond the swipe.<br />Live the vibe.
            </p>
            <a
              href="https://vivr.in"
              className="footer__url"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit vivr.in"
            >
              vivr.in
            </a>
          </motion.div>

          {/* Links */}
          <motion.div
            className="footer__links-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h4 className="footer__col-heading">Legal & Info</h4>
            <ul className="footer__links">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer__link">{link.label}</Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            className="footer__social-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h4 className="footer__col-heading">Follow Us</h4>
            <div className="footer__socials">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  className="footer__social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {s.icon}
                  <span>{s.label}</span>
                </motion.a>
              ))}
            </div>

            <motion.a
              href="#hero-cta"
              className="footer__waitlist-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              id="footer-waitlist-btn"
            >
              Join the Waitlist ✦
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="footer__bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="footer__copy">
            © {new Date().getFullYear()} Vivr. All rights reserved.
          </p>
          <div className="footer__made-by">
            <span>A Product of</span>
            <span className="footer__sivon gradient-text">Sivon Technologies</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
