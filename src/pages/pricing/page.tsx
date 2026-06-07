import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import { Link } from 'react-router-dom';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Simple, Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
              No hidden fees. Pay only for what you use.
            </p>
          </div>

          <div className="bg-surface rounded-2xl shadow-lg p-12 mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                For Screening Attendees
              </h2>
              <p className="text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                Buying tickets is free! You only pay the ticket price set by screening exhibitors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-surface-muted rounded-xl">
                <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-full mx-auto mb-4">
                  <i className="ri-ticket-line text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Ticket Price
                </h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Set by screening exhibitor
                </p>
              </div>

              <div className="text-center p-6 bg-surface-muted rounded-xl">
                <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-full mx-auto mb-4">
                  <i className="ri-add-line text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Service Fee
                </h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Varies by screening (if applicable)
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-xl text-white">
                <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
                  <i className="ri-check-line text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Total
                </h3>
                <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Clearly displayed before checkout
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-2xl shadow-lg p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                For Screening Exhibitors
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
                Sign up for an exhibitor account — once approved, you can list screenings, sell across
                channels, validate tickets at the gate, and track payouts from one dashboard.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/exhibitor/signup"
                className="inline-block px-8 py-3 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full font-medium hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap cursor-pointer text-center"
              >
                Get started
              </Link>
              <Link
                to="/for-exhibitors"
                className="inline-block px-8 py-3 border border-gray-300 text-muted-foreground rounded-full font-medium hover:bg-surface-muted transition-all whitespace-nowrap cursor-pointer text-center"
              >
                Learn more
              </Link>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Have questions about pricing?
            </p>
            <Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full font-medium hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap cursor-pointer">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
