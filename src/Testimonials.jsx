import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Abhay Sharma',
    age: 26,
    city: 'Mumbai',
    role: 'UX Designer',
    avatar: 'AB',
    avatarColor: 'linear-gradient(135deg, #FF968A, #C679E3)',
    quote: 'Finally an app where I know the person I\'m talking to is actually real. The video date feature is a game changer — I had an amazing conversation before we even decided to meet.',
    highlight: 'video date feature is a game changer',
    stars: 5,
    verified: true,
    tag: 'Beta Tester'
  },
  {
    id: 2,
    name: 'Harshita Mehta',
    age: 24,
    city: 'Bangalore',
    role: 'Software Engineer',
    avatar: 'HM',
    avatarColor: 'linear-gradient(135deg, #C679E3, #DC7FC2)',
    quote: 'As a woman, safety is my biggest concern in dating apps. Vivr\'s selfie verification made me actually comfortable swiping. The video dates let me filter out bad vibes immediately.',
    highlight: 'selfie verification made me actually comfortable',
    stars: 5,
    verified: true,
    tag: 'Early Access'
  },
  {
    id: 3,
    name: 'Tanmay Singh',
    age: 29,
    city: 'Delhi',
    role: 'Startup Founder',
    avatar: 'TS',
    avatarColor: 'linear-gradient(135deg, #DC7FC2, #FF968A)',
    quote: 'I was skeptical about dating apps but Vivr\'s approach is different. HD video before meeting in person saves so much time and awkwardness. The UI is beautiful too.',
    highlight: 'saves so much time and awkwardness',
    stars: 5,
    verified: true,
    tag: 'Beta Tester'
  },
  {
    id: 4,
    name: 'Ananya Iyer',
    age: 23,
    city: 'Chennai',
    role: 'Medical Student',
    avatar: 'AI',
    avatarColor: 'linear-gradient(135deg, #FF968A, #E879A0)',
    quote: 'The verification process took literally 10 seconds. And knowing everyone else is verified too? That peace of mind is priceless. Can\'t wait for the full launch!',
    highlight: 'peace of mind is priceless',
    stars: 5,
    verified: true,
    tag: 'Verified Member'
  },
  {
    id: 5,
    name: 'Rahul Verma',
    age: 27,
    city: 'Hyderabad',
    role: 'Data Scientist',
    avatar: 'RV',
    avatarColor: 'linear-gradient(135deg, #C679E3, #FF968A)',
    quote: 'Most dating apps feel like a chore. Vivr actually feels intentional — the design, the verification, the video calls. This is what modern dating should be.',
    highlight: 'Vivr actually feels intentional',
    stars: 5,
    verified: true,
    tag: 'Early Access'
  },
  {
    id: 6,
    name: 'Sera Patel',
    age: 25,
    city: 'Pune',
    role: 'Product Manager',
    avatar: 'SR',
    avatarColor: 'linear-gradient(135deg, #E879A0, #C679E3)',
    quote: 'Had my first Vivr video date last week — we literally talked for 2 hours! When we finally met IRL it felt like meeting an old friend, not a stranger. 10/10.',
    highlight: 'felt like meeting an old friend',
    stars: 5,
    verified: true,
    tag: 'Beta Tester'
  }
]

function StarRating({ count }) {
  return (
    <div className="testi__stars" aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FF968A">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section className="testi" id="testimonials" aria-labelledby="testi-heading">
      <div className="testi__bg-orb" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="testi__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="testi__eyebrow">Real Voices</span>
          <h2 id="testi-heading" className="testi__heading">
            People are Already <span className="gradient-text">Loving Vivr.</span>
          </h2>
          <p className="testi__subheading">
            Real stories from verified members across India — here's what people say about Vivr.
          </p>
        </motion.div>

        {/* Featured large testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            className="testi__featured glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="testi__featured-quote">
              <svg className="testi__quote-icon" width="40" height="30" viewBox="0 0 40 30" fill="none">
                <path d="M0 30V18C0 7.6 5.333 1.867 16 0l2 4C13.067 5.6 11.067 8.667 10.667 13.333H17.333V30H0zM22.667 30V18C22.667 7.6 28 1.867 38.667 0l2 4C35.733 5.6 33.733 8.667 33.333 13.333H40V30H22.667z" fill="url(#quoteGrad)"/>
                <defs>
                  <linearGradient id="quoteGrad" x1="0" y1="0" x2="40" y2="30">
                    <stop offset="0%" stopColor="#FF968A" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#C679E3" stopOpacity="0.2"/>
                  </linearGradient>
                </defs>
              </svg>
              <p className="testi__featured-text">
                {testimonials[activeIdx].quote.split(testimonials[activeIdx].highlight).map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="testi__highlight gradient-text">{testimonials[activeIdx].highlight}</span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            <div className="testi__featured-author">
              <div className="testi__avatar" style={{ background: testimonials[activeIdx].avatarColor }}>
                {testimonials[activeIdx].avatar}
              </div>
              <div className="testi__author-info">
                <div className="testi__author-name">
                  {testimonials[activeIdx].name}, {testimonials[activeIdx].age}
                  {testimonials[activeIdx].verified && (
                    <span className="testi__verified-badge">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round"/>
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
                <div className="testi__author-meta">
                  {testimonials[activeIdx].role} · {testimonials[activeIdx].city}
                </div>
                <StarRating count={testimonials[activeIdx].stars} />
              </div>
              <span className="testi__tag">{testimonials[activeIdx].tag}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Testimonial selector cards */}
        <div className="testi__grid">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.id}
              className={`testi__mini ${i === activeIdx ? 'testi__mini--active' : ''}`}
              onClick={() => setActiveIdx(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              id={`testi-card-${t.id}`}
              aria-label={`View testimonial from ${t.name}`}
            >
              <div className="testi__mini-top">
                <div className="testi__mini-avatar" style={{ background: t.avatarColor }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testi__mini-name">{t.name.split(' ')[0]}</div>
                  <div className="testi__mini-city">{t.city}</div>
                </div>
              </div>
              <p className="testi__mini-quote">"{t.quote.slice(0, 72)}..."</p>
              <StarRating count={t.stars} />
            </motion.button>
          ))}
        </div>

        {/* Rating summary bar */}
        <motion.div
          className="testi__rating-bar glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="testi__rating-left">
            <div className="testi__big-rating gradient-text">4.9</div>
            <div>
              <StarRating count={5} />
              <div className="testi__rating-sub">Average rating from beta testers</div>
            </div>
          </div>
          <div className="testi__rating-divider" />
          <div className="testi__rating-stats">
            {[
              { pct: '92%', label: 'Feel safer on Vivr' },
              { pct: '88%', label: 'Prefer video dates first' },
              { pct: '97%', label: 'Would recommend Vivr' },
            ].map((s) => (
              <div key={s.label} className="testi__rating-stat">
                <div className="testi__rating-pct gradient-text">{s.pct}</div>
                <div className="testi__rating-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
