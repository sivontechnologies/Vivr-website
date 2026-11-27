import PageLayout from './PageLayout'

export default function RefundPolicy() {
  return (
    <PageLayout
      eyebrow="Billing & Transparency"
      title="Refund & Cancellation Policy"
      subtitle="Last Updated: November 2026 — Clear terms for Vivr Verified Membership (₹499/month) operated by Sivon Technologies."
      accentColor="rgba(255, 107, 158, 0.2)"
    >
      <div className="page-section-card" style={{ marginBottom: 24 }}>
        <h2>1. Digital Subscription Overview</h2>
        <p>
          Vivr (vivr.in) offers a paid digital subscription — <strong>Vivr Verified Membership (₹499/month)</strong> — operated by <strong>Sivon Technologies</strong>. This plan unlocks live selfie verification, verified discovery pool access, 3-Minute Blind Vibe Rooms, HD Video Dates, and intentional 1-on-1 chat slots.
        </p>
      </div>

      <div className="page-section-card" style={{ marginBottom: 24 }}>
        <h2>2. Non-Refundable Once Activated</h2>
        <p>
          Because Vivr Verified Membership is a digital service whose verification and platform benefits are provisioned immediately upon payment confirmation, subscription fees for the active billing period are generally <strong>non-refundable</strong> once activated.
        </p>
      </div>

      <div className="page-section-card" style={{ marginBottom: 24 }}>
        <h2>3. Accidental, Duplicate, or Failed Transactions</h2>
        <p>
          If you experience an accidental duplicate charge, an unauthorized charge, or a debit where your Vivr Verified Membership was not activated due to a technical/gateway issue, you are eligible for a <strong>100% refund</strong>.
        </p>
        <p style={{ marginTop: 10 }}>
          Approved refunds are processed back to your original payment method (UPI, Card, or NetBanking) within <strong>5–7 working days</strong>.
        </p>
      </div>

      <div className="page-section-card" style={{ marginBottom: 24 }}>
        <h2>4. Cancellation Policy</h2>
        <p>
          You may cancel your monthly subscription renewal at any time before your next billing date from the app settings or by emailing <a href="mailto:support@vivr.in">support@vivr.in</a>. Upon cancellation, you will continue to enjoy your Vivr Verified benefits until the end of your current paid 30-day cycle, with no further charges.
        </p>
      </div>

      <div className="page-section-card">
        <h2>5. Contact for Billing & Refund Support</h2>
        <p>
          For any payment, cancellation, or refund queries, please include your registered phone number/email and transaction ID and contact:
        </p>
        <p style={{ marginTop: 10 }}>
          <strong>Sivon Technologies (Vivr Support)</strong><br />
          Email: <a href="mailto:support@vivr.in">support@vivr.in</a><br />
          Website: <a href="https://vivr.in">https://vivr.in</a><br />
          Jurisdiction: Uttar Pradesh, India
        </p>
      </div>
    </PageLayout>
  )
}
