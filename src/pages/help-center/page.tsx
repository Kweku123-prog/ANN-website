import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import { Link } from 'react-router-dom';

export default function HelpCenterPage() {
  const helpTopics = [
    {
      icon: 'ri-ticket-line',
      title: 'Buying Tickets',
      description: 'Learn how to purchase tickets for screenings',
      articles: [
        { title: 'How to buy tickets', slug: 'how-to-buy-tickets' },
        { title: 'Payment methods', slug: 'payment-methods' },
        { title: 'Ticket delivery', slug: 'ticket-delivery' },
        { title: 'Group bookings', slug: 'group-bookings' }
      ]
    },
    {
      icon: 'ri-refund-line',
      title: 'Refunds & Cancellations',
      description: 'Information about refunds and cancellations',
      articles: [
        { title: 'Refund policy', slug: 'refund-policy' },
        { title: 'Cancel my order', slug: 'cancel-order' },
        { title: 'Screening cancellation', slug: 'event-cancellation' },
        { title: 'Transfer tickets', slug: 'transfer-tickets' }
      ]
    },
    {
      icon: 'ri-account-circle-line',
      title: 'Account Management',
      description: 'Manage your African Art Network account',
      articles: [
        { title: 'Create account', slug: 'create-account' },
        { title: 'Reset password', slug: 'reset-password' },
        { title: 'Update profile', slug: 'update-profile' },
        { title: 'Delete account', slug: 'delete-account' }
      ]
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Safety & Security',
      description: 'Stay safe when buying tickets',
      articles: [
        { title: 'Secure payments', slug: 'secure-payments' },
        { title: 'Avoid scams', slug: 'avoid-scams' },
        { title: 'Verify tickets', slug: 'verify-tickets' },
        { title: 'Report issues', slug: 'report-issues' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              How Can We Help You?
            </h1>
            <p className="text-lg text-muted-foreground mb-10" style={{ fontFamily: 'Inter, sans-serif' }}>
              Find answers to common questions and get the support you need
            </p>
            
            <div className="relative max-w-2xl mx-auto">
              <div className="flex items-center bg-surface rounded-full shadow-lg overflow-hidden">
                <div className="flex items-center justify-center w-12 h-12">
                  <i className="ri-search-line text-gray-400 text-lg"></i>
                </div>
                <input
                  type="text"
                  placeholder="Search for help..."
                  className="flex-1 py-4 pr-6 text-sm outline-none"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {helpTopics.map((topic, index) => (
              <div key={index} className="bg-surface rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer">
                <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-lg mb-4">
                  <i className={`${topic.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {topic.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {topic.description}
                </p>
                <ul className="space-y-2">
                  {topic.articles.map((article, idx) => (
                    <li key={idx}>
                      <Link to={`/help-article/${article.slug}`} className="text-sm text-[#FF0080] hover:underline cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Still need help?
            </p>
            <Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full font-medium hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap cursor-pointer">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
