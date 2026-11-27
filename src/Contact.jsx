import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import PageLayout from './PageLayout'

const faqs = [
  { q: 'When will Vivr launch?', a: 'Vivr is currently live in pre-launch across India with our web portal at vivr.in and Android build in final testing.' },
  { q: 'How much does Vivr Verified Membership cost?', a: 'Creating an account is free. Full Vivr Verified Membership (including live selfie verification badge, Blind Vibe Rooms, HD Video Dates, and 3 intentional chat slots) is ₹499/month.' },
  { q: 'How does selfie verification work?', a: 'You take a quick live selfie in the app. Our AI compares it to your profile photos in real time and confirms you\'re the same person — usually under 10 seconds.' },
  { q: 'Which cities will Vivr launch in first?', a: 'Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Jaipur, Ahmedabad, Surat, Lucknow, and Chandigarh.' },
]

const contactOptions = [
  { icon: '💌', title: 'General Enquiries', email: 'support@vivr.in', desc: 'For anything else — partnerships, press, or general questions.' },
  { icon: '🛡️', title: 'Safety & Reports', email: 'safety@vivr.in', desc: 'Report a user, incident, or safety concern. We respond within 24 hours.' },
  { icon: '⚖️', title: 'Legal & Privacy', email: 'legal@vivr.in', desc: 'Data requests, legal notices, and compliance enquiries.' },
  { icon: '🤝', title: 'Business & Partnerships', email: 'business@vivr.in', desc: 'Collaborations, investor relations, and media enquiries.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 }, colors: ['#FF968A', '#C679E3', '#4ade80'] })
  }

  return (
    <PageLayout
      eyebrow="Get in Touch"
      title="Contact Us"
      subtitle="Whether you have a question, a collaboration idea, or just want to say hi — we'd love to hear from you."
      accentColor="rgba(255,150,138,0.18)"
    >
      {/* Contact option cards */}
      <div className="contact-grid">
        {contactOptions.map((opt, i) => (
          <motion.a
            key={opt.title}
            href={`mailto:${opt.email}`}
            className="page-section-card contact-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.01 }}
            style={{ display: 'block', cursor: 'pointer', textDecoration: 'none' }}
          >
            <div style={{ fontSize: 28, marginBottom: 12 }}>{opt.icon}</div>
            <h3 style={{ marginBottom: 6 }}>{opt.title}</h3>
            <p style={{ marginBottom: 10 }}>{opt.desc}</p>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-violet)' }}>{opt.email} →</span>
          </motion.a>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', margin: '48px 0' }} />

      {/* Contact form */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 8 }}>
          Send a Message
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: 32, lineHeight: 1.65 }}>
          Prefer to write to us directly? Fill in the form below and we'll get back to you within 2 business days.
        </p>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              className="contact-form"
              onSubmit={handleSubmit}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Arjun Sharma"
                    className="contact-form__input"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="arjun@example.com"
                    className="contact-form__input"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What's on your mind?"
                  className="contact-form__input"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  placeholder="Tell us everything..."
                  className="contact-form__textarea"
                  rows={6}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="contact-form__submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                id="contact-submit-btn"
              >
                Send Message ✦
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              className="contact-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="contact-success__icon">🎉</div>
              <h3>Message sent successfully!</h3>
              <p>Thanks for reaching out. We'll be in touch within 2 business days.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* FAQ */}
      <div style={{ marginTop: 64 }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 24 }}>
          Frequently Asked Questions
        </h2>
        {faqs.map((faq, i) => (
          <motion.div
            key={faq.q}
            className="faq-item"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              className={`faq-item__q ${openFaq === i ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              id={`faq-btn-${i}`}
            >
              <span>{faq.q}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s', flexShrink: 0 }}>
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <AnimatePresence>
              {openFaq === i && (
                <motion.div
                  className="faq-item__a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p>{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 0;
        }
        .contact-card h3 { font-size: 1rem !important; }
        .contact-form { display: flex; flex-direction: column; gap: 20px; }
        .contact-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .contact-form__field { display: flex; flex-direction: column; gap: 8px; }
        .contact-form__label { font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-muted); }
        .contact-form__input, .contact-form__textarea {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 14px 18px;
          font-size: 15px;
          color: var(--text-primary);
          font-family: var(--font-main);
          transition: border-color 0.3s, box-shadow 0.3s;
          resize: none;
        }
        .contact-form__input::placeholder, .contact-form__textarea::placeholder { color: var(--text-muted); }
        .contact-form__input:focus, .contact-form__textarea:focus {
          border-color: rgba(198,121,227,0.4);
          box-shadow: 0 0 0 3px rgba(198,121,227,0.08);
        }
        .contact-form__submit {
          align-self: flex-start;
          padding: 15px 32px;
          background: var(--gradient-primary);
          border-radius: 50px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.01em;
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 4px 24px rgba(198,121,227,0.4);
        }
        .contact-form__submit:hover { box-shadow: 0 8px 32px rgba(198,121,227,0.55); opacity: 0.92; }
        .contact-success {
          text-align: center;
          padding: 48px 32px;
          background: rgba(74,222,128,0.05);
          border: 1px solid rgba(74,222,128,0.2);
          border-radius: 20px;
        }
        .contact-success__icon { font-size: 48px; margin-bottom: 16px; }
        .contact-success h3 { font-size: 1.3rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
        .contact-success p { color: var(--text-secondary); font-size: 0.95rem; }
        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .faq-item__q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 0;
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: color 0.3s;
        }
        .faq-item__q:hover, .faq-item__q.open { color: var(--accent-violet); }
        .faq-item__a {
          overflow: hidden;
          padding-bottom: 20px;
        }
        .faq-item__a p { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7; }
        @media (max-width: 640px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-form__row { grid-template-columns: 1fr; }
          .contact-form__submit { width: 100%; text-align: center; }
        }
      `}</style>
    </PageLayout>
  )
}
