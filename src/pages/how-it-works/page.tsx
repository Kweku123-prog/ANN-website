import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import { Link } from 'react-router-dom';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Browse Screenings',
      description: 'Explore cinema screenings and film programmes happening near you. Use our search and filter tools to find exactly what you\'re looking for.',
      icon: 'ri-search-line'
    },
    {
      number: '02',
      title: 'Select Your Tickets',
      description: 'Choose your preferred ticket type and quantity. Review screening details, pricing, and seating options before proceeding.',
      icon: 'ri-ticket-line'
    },
    {
      number: '03',
      title: 'Secure Payment',
      description: 'Complete your purchase using our secure payment gateway. We accept mobile money, cards, and bank transfers through Paystack.',
      icon: 'ri-secure-payment-line'
    },
    {
      number: '04',
      title: 'Get Your Ticket',
      description: 'Receive your ticket reference number instantly via email and SMS. Present this number at the screening entrance for validation.',
      icon: 'ri-smartphone-line'
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              How It Works
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
              Getting tickets for your favorite screenings is simple and secure with African Art Network
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-surface rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all h-full">
                  <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-xl mb-6">
                    <i className={`${step.icon} text-white text-3xl`}></i>
                  </div>
                  <div className="text-5xl font-bold text-gray-100 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-arrow-right-line text-[#FF0080] text-2xl"></i>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-surface rounded-2xl shadow-lg p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Why Choose African Art Network?
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-[#FF0080] text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Instant Confirmation
                      </h4>
                      <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Get your ticket reference number immediately after payment
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-[#FF0080] text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Secure Payments
                      </h4>
                      <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                        256-bit SSL encryption protects all your transactions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-[#FF0080] text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        24/7 Support
                      </h4>
                      <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Our customer support team is always ready to help
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-[#FF0080] text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Easy Refunds
                      </h4>
                      <p className="text-sm text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Simple refund process for cancelled screenings
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative w-full h-96 overflow-hidden rounded-2xl">
                <img
                  src="https://readdy.ai/api/search-image?query=happy%20diverse%20group%20of%20young%20people%20enjoying%20live%20music%20concert%20event%20festival%20celebration%20vibrant%20colorful%20atmosphere%20simple%20clean%20background%20modern%20photography%20style&width=600&height=400&seq=hiw-001&orientation=landscape"
                  alt="People enjoying screenings"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              Browse screenings and get your tickets today
            </p>
            <Link to="/screenings" className="inline-block px-8 py-4 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full text-lg font-bold hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap cursor-pointer">
              Browse Screenings
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
