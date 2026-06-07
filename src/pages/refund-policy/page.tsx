import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Refund Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12" style={{ fontFamily: 'Inter, sans-serif' }}>
            Last updated: January 2025
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                1. General Refund Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Refund eligibility is determined by the screening exhibitor's specific refund policy. Each screening may have different refund terms, which are clearly displayed on the screening page before purchase.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                2. Standard Refund Timeline
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Generally, refund requests must be submitted at least 48 hours before the screening start time. Refunds are typically processed within 5-7 business days after approval.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                3. Screening Cancellation
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                If a screening is cancelled by the exhibitor, all ticket holders will receive a full refund automatically. Refunds will be processed to the original payment method within 5-7 business days.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                4. Screening Postponement
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                If a screening is postponed, your ticket will automatically be valid for the new date. If you cannot attend the rescheduled screening, you may request a refund according to the screening exhibitor's policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                5. Non-Refundable Items
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Service fees and processing charges are generally non-refundable unless the screening is cancelled by the exhibitor. Special promotional tickets may have different refund terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                6. How to Request a Refund
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                To request a refund, contact our support team at support@ghanacinematrain.gov.gh with your ticket reference number and order details. Include the reason for your refund request.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                7. Refund Processing
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Approved refunds are processed to the original payment method. Depending on your bank or payment provider, it may take an additional 3-5 business days for the refund to appear in your account.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                8. Partial Refunds
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                In some cases, partial refunds may be offered depending on the timing of your request and the screening exhibitor's policy. Service fees may be deducted from partial refunds.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                9. Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                For questions about refunds or to request a refund, contact us at support@ghanacinematrain.gov.gh or call +233 0595555981. Our support team is available Monday to Friday, 8am to 6pm.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
