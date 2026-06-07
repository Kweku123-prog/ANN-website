import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Terms of Service
          </h1>
          <p className="text-sm text-gray-500 mb-12" style={{ fontFamily: 'Inter, sans-serif' }}>
            Last updated: January 2025
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                By accessing and using Ghana Cinema Train, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                2. Use of Service
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Ghana Cinema Train provides a platform for purchasing event tickets. You agree to use our service only for lawful purposes and in accordance with these terms. You are responsible for maintaining the confidentiality of your account information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                3. Ticket Purchases
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                All ticket sales are final unless otherwise stated by the event exhibitor. Ticket prices, availability, and event details are subject to change. You are responsible for reviewing event details before purchase.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                4. Payment Terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Payment must be made in full at the time of purchase. We accept payments through Paystack. All transactions are subject to verification and approval. Service fees may apply and will be clearly displayed before purchase.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                5. Ticket Delivery
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Tickets are delivered electronically via email and SMS in the form of a reference number. You are responsible for presenting this reference number at the event entrance. Lost or stolen reference numbers should be reported immediately.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                6. Event Changes and Cancellations
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Event exhibitors reserve the right to change event details or cancel events. In case of cancellation, refunds will be processed according to the event exhibitor's refund policy. Ghana Cinema Train is not responsible for event changes or cancellations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                7. Prohibited Activities
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                You may not resell tickets for profit, use automated systems to purchase tickets, or engage in any fraudulent activities. Violation of these terms may result in account suspension and legal action.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                8. Limitation of Liability
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                Ghana Cinema Train acts as a ticketing platform and is not responsible for the quality, safety, or legality of events. Our liability is limited to the amount paid for tickets.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                9. Contact Information
              </h2>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                For questions about these Terms of Service, contact us at support@ghanacinematrain.gov.gh or call +233 0595555981.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
