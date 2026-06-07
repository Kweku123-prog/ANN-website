import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12" style={{ fontFamily: 'Inter, sans-serif' }}>
            Last updated: January 2025
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                1. Information We Collect
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We collect information you provide directly to us when you create an account, purchase tickets, or contact us for support. This includes your name, email address, phone number, and payment information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                2. How We Use Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We use the information we collect to process your ticket purchases, send you order confirmations and ticket reference numbers, provide customer support, and send you marketing communications (with your consent).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                3. Information Sharing
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We share your information with screening exhibitors for the screenings you purchase tickets for. We also share information with payment processors to complete transactions. We do not sell your personal information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                4. Data Security
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We implement appropriate security measures to protect your personal information. All payment transactions are encrypted using 256-bit SSL encryption and processed through secure payment gateways.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                5. Your Rights
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                You have the right to access, update, or delete your personal information. You can also opt out of marketing communications at any time. Contact us at support@ghanacinematrain.gov.gh to exercise these rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                6. Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We use cookies to improve your experience on our website, remember your preferences, and analyze site traffic. You can control cookie settings through your browser.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                7. Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                8. Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                If you have any questions about this privacy policy, please contact us at support@ghanacinematrain.gov.gh or call +233 0595555981.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
