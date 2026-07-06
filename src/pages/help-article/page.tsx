import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function HelpArticlePage() {
  const { slug } = useParams<{ slug: string }>();

  const articles: Record<string, {
    title: string;
    category: string;
    content: Array<{ type: 'heading' | 'paragraph' | 'list'; text?: string; items?: string[] }>;
    relatedArticles: Array<{ title: string; slug: string }>;
  }> = {
    'how-to-buy-tickets': {
      title: 'How to Buy Tickets',
      category: 'Buying Tickets',
      content: [
        { type: 'paragraph', text: 'Purchasing tickets on African Art Network is quick and easy. Follow these simple steps to secure your spot at your favorite screenings:' },
        { type: 'heading', text: 'Step 1: Find Your Screening' },
        { type: 'paragraph', text: 'Browse through our screenings page or use the search function to find the screening you want to attend. You can filter by date, location, category, or price range.' },
        { type: 'heading', text: 'Step 2: Select Your Tickets' },
        { type: 'paragraph', text: 'Once you\'ve found your screening, click on it to view details. Choose your preferred ticket type (Early Bird, Regular, VIP, etc.) and select the quantity you need.' },
        { type: 'heading', text: 'Step 3: Review Your Order' },
        { type: 'paragraph', text: 'Check your order summary to ensure everything is correct. You\'ll see the ticket price, service fee, and total amount.' },
        { type: 'heading', text: 'Step 4: Complete Payment' },
        { type: 'paragraph', text: 'Click "Proceed to Payment" and choose your preferred payment method. We accept:' },
        { type: 'list', items: ['Mobile Money (MTN, Vodafone, AirtelTigo)', 'Credit/Debit Cards (Visa, Mastercard)', 'Bank Transfer'] },
        { type: 'heading', text: 'Step 5: Receive Your Tickets' },
        { type: 'paragraph', text: 'After successful payment, you\'ll receive your tickets via email and SMS. You can also access them from your account dashboard.' },
        { type: 'heading', text: 'Important Tips' },
        { type: 'list', items: ['Book early to get the best prices', 'Double-check screening details before purchasing', 'Save your tickets on your phone for easy access', 'Arrive early at the venue for smooth entry'] }
      ],
      relatedArticles: [
        { title: 'Payment Methods', slug: 'payment-methods' },
        { title: 'Ticket Delivery', slug: 'ticket-delivery' },
        { title: 'Group Bookings', slug: 'group-bookings' }
      ]
    },
    'payment-methods': {
      title: 'Payment Methods',
      category: 'Buying Tickets',
      content: [
        { type: 'paragraph', text: 'African Art Network accepts multiple payment methods to make your ticket purchase convenient and secure.' },
        { type: 'heading', text: 'Mobile Money' },
        { type: 'paragraph', text: 'Pay directly from your mobile money wallet. We support:' },
        { type: 'list', items: ['MTN Mobile Money', 'Vodafone Cash', 'AirtelTigo Money'] },
        { type: 'paragraph', text: 'Simply enter your mobile number and approve the payment prompt on your phone.' },
        { type: 'heading', text: 'Credit/Debit Cards' },
        { type: 'paragraph', text: 'We accept all major credit and debit cards including Visa, Mastercard, and American Express. Your card information is encrypted and secure.' },
        { type: 'heading', text: 'Bank Transfer' },
        { type: 'paragraph', text: 'For large group bookings, you can pay via bank transfer. Contact our support team for bank details and instructions.' },
        { type: 'heading', text: 'Payment Security' },
        { type: 'paragraph', text: 'All payments are processed through secure, PCI-compliant payment gateways. We never store your full card details on our servers.' }
      ],
      relatedArticles: [
        { title: 'How to Buy Tickets', slug: 'how-to-buy-tickets' },
        { title: 'Secure Payments', slug: 'secure-payments' },
        { title: 'Refund Policy', slug: 'refund-policy' }
      ]
    },
    'ticket-delivery': {
      title: 'Ticket Delivery',
      category: 'Buying Tickets',
      content: [
        { type: 'paragraph', text: 'After purchasing your tickets, you\'ll receive them through multiple channels for your convenience.' },
        { type: 'heading', text: 'Email Delivery' },
        { type: 'paragraph', text: 'Your tickets will be sent to the email address you provided during checkout. Check your inbox and spam folder.' },
        { type: 'heading', text: 'SMS Delivery' },
        { type: 'paragraph', text: 'You\'ll also receive a text message with your ticket details and a link to view your tickets online.' },
        { type: 'heading', text: 'Account Dashboard' },
        { type: 'paragraph', text: 'All your tickets are stored in your African Art Network account. Log in anytime to view, download, or share your tickets.' },
        { type: 'heading', text: 'Mobile App' },
        { type: 'paragraph', text: 'Download our mobile app to access your tickets offline. Perfect for screenings with limited internet connectivity.' },
        { type: 'heading', text: 'What to Bring' },
        { type: 'list', items: ['Your ticket (printed or on your phone)', 'Valid ID matching the ticket holder\'s name', 'Payment confirmation (if requested)'] }
      ],
      relatedArticles: [
        { title: 'How to Buy Tickets', slug: 'how-to-buy-tickets' },
        { title: 'Verify Tickets', slug: 'verify-tickets' },
        { title: 'Transfer Tickets', slug: 'transfer-tickets' }
      ]
    },
    'group-bookings': {
      title: 'Group Bookings',
      category: 'Buying Tickets',
      content: [
        { type: 'paragraph', text: 'Planning to attend a screening with a large group? We offer special group booking options and discounts.' },
        { type: 'heading', text: 'Group Discounts' },
        { type: 'paragraph', text: 'Groups of 10 or more people may qualify for special discounts. The discount varies by screening and ticket type.' },
        { type: 'heading', text: 'How to Book for Groups' },
        { type: 'list', items: ['Select your screening and ticket type', 'Enter the number of tickets needed', 'If eligible, group discount will be applied automatically', 'Complete payment using any of our payment methods'] },
        { type: 'heading', text: 'Corporate Bookings' },
        { type: 'paragraph', text: 'For corporate screenings or team outings, contact our corporate sales team for customized packages and invoicing options.' },
        { type: 'heading', text: 'Seating Arrangements' },
        { type: 'paragraph', text: 'For screenings with assigned seating, we\'ll do our best to seat your group together. Make sure to complete your booking in one transaction.' },
        { type: 'heading', text: 'Contact Us' },
        { type: 'paragraph', text: 'For group bookings of 50+ people, please contact our support team for personalized assistance and special rates.' }
      ],
      relatedArticles: [
        { title: 'How to Buy Tickets', slug: 'how-to-buy-tickets' },
        { title: 'Payment Methods', slug: 'payment-methods' },
        { title: 'Contact Us', slug: 'contact' }
      ]
    },
    'refund-policy': {
      title: 'Refund Policy',
      category: 'Refunds & Cancellations',
      content: [
        { type: 'paragraph', text: 'We understand that plans change. Here\'s everything you need to know about our refund policy.' },
        { type: 'heading', text: 'Refund Eligibility' },
        { type: 'paragraph', text: 'Refunds are available under the following conditions:' },
        { type: 'list', items: ['Screening is cancelled by the exhibitor', 'Screening is postponed and you cannot attend the new date', 'Duplicate purchase made by mistake', 'Request made within 24 hours of purchase (for screenings more than 7 days away)'] },
        { type: 'heading', text: 'Non-Refundable Situations' },
        { type: 'list', items: ['Change of mind after 24 hours', 'Failure to attend the screening', 'Screenings that have already taken place', 'Service fees (non-refundable in most cases)'] },
        { type: 'heading', text: 'How to Request a Refund' },
        { type: 'paragraph', text: 'To request a refund, log into your account, go to your order history, and click "Request Refund" on the eligible order. You can also contact our support team.' },
        { type: 'heading', text: 'Refund Processing Time' },
        { type: 'paragraph', text: 'Approved refunds are processed within 5-10 business days. The funds will be returned to your original payment method.' },
        { type: 'heading', text: 'Screening Exhibitor Policies' },
        { type: 'paragraph', text: 'Some screenings may have specific refund policies set by the exhibitor. These will be clearly stated on the screening page before purchase.' }
      ],
      relatedArticles: [
        { title: 'Cancel My Order', slug: 'cancel-order' },
        { title: 'Screening Cancellation', slug: 'event-cancellation' },
        { title: 'Transfer Tickets', slug: 'transfer-tickets' }
      ]
    },
    'cancel-order': {
      title: 'Cancel My Order',
      category: 'Refunds & Cancellations',
      content: [
        { type: 'paragraph', text: 'Need to cancel your ticket order? Here\'s how to do it and what to expect.' },
        { type: 'heading', text: 'Cancellation Window' },
        { type: 'paragraph', text: 'You can cancel your order within 24 hours of purchase if the screening is more than 7 days away. After this period, cancellations are subject to our refund policy.' },
        { type: 'heading', text: 'How to Cancel' },
        { type: 'list', items: ['Log into your African Art Network account', 'Go to "My Orders" or "Order History"', 'Find the order you want to cancel', 'Click "Cancel Order" and confirm', 'You\'ll receive a cancellation confirmation via email'] },
        { type: 'heading', text: 'Partial Cancellations' },
        { type: 'paragraph', text: 'If you purchased multiple tickets and only want to cancel some of them, contact our support team for assistance.' },
        { type: 'heading', text: 'Refund After Cancellation' },
        { type: 'paragraph', text: 'If your cancellation is approved, the refund will be processed within 5-10 business days to your original payment method.' },
        { type: 'heading', text: 'Alternative Options' },
        { type: 'paragraph', text: 'Instead of cancelling, you can also transfer your tickets to someone else or exchange them for a different screening date (if available).' }
      ],
      relatedArticles: [
        { title: 'Refund Policy', slug: 'refund-policy' },
        { title: 'Transfer Tickets', slug: 'transfer-tickets' },
        { title: 'Contact Support', slug: 'contact' }
      ]
    },
    'event-cancellation': {
      title: 'Screening Cancellation',
      category: 'Refunds & Cancellations',
      content: [
        { type: 'paragraph', text: 'If a screening you purchased tickets for is cancelled, here\'s what happens next.' },
        { type: 'heading', text: 'Notification' },
        { type: 'paragraph', text: 'You\'ll be notified immediately via email and SMS if a screening is cancelled. Check your account dashboard for updates.' },
        { type: 'heading', text: 'Automatic Refunds' },
        { type: 'paragraph', text: 'For cancelled screenings, refunds are processed automatically within 5-10 business days. You don\'t need to request a refund.' },
        { type: 'heading', text: 'Full Refund' },
        { type: 'paragraph', text: 'You\'ll receive a full refund including the ticket price and service fees when a screening is cancelled by the exhibitor.' },
        { type: 'heading', text: 'Rescheduled Screenings' },
        { type: 'paragraph', text: 'If a screening is rescheduled rather than cancelled, your tickets remain valid for the new date. If you cannot attend, you can request a refund.' },
        { type: 'heading', text: 'Contact the Exhibitor' },
        { type: 'paragraph', text: 'For questions about why a screening was cancelled or alternative arrangements, contact the screening exhibitor directly through the screening page.' }
      ],
      relatedArticles: [
        { title: 'Refund Policy', slug: 'refund-policy' },
        { title: 'Cancel My Order', slug: 'cancel-order' },
        { title: 'Contact Support', slug: 'contact' }
      ]
    },
    'transfer-tickets': {
      title: 'Transfer Tickets',
      category: 'Refunds & Cancellations',
      content: [
        { type: 'paragraph', text: 'Can\'t attend a screening? You can transfer your tickets to someone else instead of cancelling.' },
        { type: 'heading', text: 'How to Transfer Tickets' },
        { type: 'list', items: ['Log into your account', 'Go to your order history', 'Select the tickets you want to transfer', 'Enter the recipient\'s email address', 'Confirm the transfer'] },
        { type: 'heading', text: 'Transfer Requirements' },
        { type: 'paragraph', text: 'Ticket transfers must be completed at least 24 hours before the screening. Some screenings may have restrictions on transfers.' },
        { type: 'heading', text: 'Recipient Notification' },
        { type: 'paragraph', text: 'The recipient will receive an email with the transferred tickets and instructions on how to access them.' },
        { type: 'heading', text: 'Transfer Fees' },
        { type: 'paragraph', text: 'Most ticket transfers are free. However, some premium screenings may charge a small transfer fee.' },
        { type: 'heading', text: 'Name Changes' },
        { type: 'paragraph', text: 'For screenings that require ID verification, make sure the ticket name matches the attendee\'s ID. Contact support for name changes.' }
      ],
      relatedArticles: [
        { title: 'Refund Policy', slug: 'refund-policy' },
        { title: 'Cancel My Order', slug: 'cancel-order' },
        { title: 'Verify Tickets', slug: 'verify-tickets' }
      ]
    }
  };

  const article = slug ? articles[slug] : null;

  if (!article) {
    return (
      <div className="min-h-screen bg-surface">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            Article Not Found
          </h1>
          <Link to="/help-center" className="text-[#FF0080] hover:underline cursor-pointer">
            Back to Help Center
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            <Link to="/help-center" className="text-muted-foreground hover:text-[#FF0080] cursor-pointer">
              Help Center
            </Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-muted-foreground">{article.category}</span>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-foreground">{article.title}</span>
          </div>

          {/* Article Header */}
          <div className="mb-12">
            <div className="inline-block px-4 py-1 bg-gradient-to-r from-[#14B8A6]/10 to-[#0D9488]/10 text-[#14B8A6] rounded-full text-sm font-medium mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              {article.category}
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              {article.title}
            </h1>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-16">
            {article.content.map((section, index) => {
              if (section.type === 'heading') {
                return (
                  <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {section.text}
                  </h2>
                );
              }
              if (section.type === 'paragraph') {
                return (
                  <p key={index} className="text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {section.text}
                  </p>
                );
              }
              if (section.type === 'list' && section.items) {
                return (
                  <ul key={index} className="list-disc list-inside space-y-2 mb-6 ml-4">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}
          </div>

          {/* Related Articles */}
          <div className="border-t border-gray-200 pt-12">
            <h3 className="text-xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Related Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {article.relatedArticles.map((related, index) => (
                <Link
                  key={index}
                  to={`/help-article/${related.slug}`}
                  className="p-4 bg-surface-muted rounded-lg hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-[#14B8A6] to-[#0D9488] rounded-lg flex-shrink-0">
                      <i className="ri-article-line text-white text-sm"></i>
                    </div>
                    <span className="text-sm font-medium text-foreground hover:text-[#FF0080]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {related.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="mt-16 p-8 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5] rounded-2xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
              Still Need Help?
            </h3>
            <p className="text-muted-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Our support team is here to assist you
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
