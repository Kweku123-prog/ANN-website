import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How do I purchase tickets?',
      answer: 'Browse screenings, select your desired screening, choose your ticket type, and proceed to payment. You will receive your ticket reference number via email and SMS immediately after payment.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods through Paystack including mobile money, credit/debit cards, and bank transfers.'
    },
    {
      question: 'Can I get a refund for my ticket?',
      answer: 'Refund eligibility depends on the screening exhibitor\'s policy. Please check the specific screening\'s refund policy before purchasing. Generally, refunds are available up to 48 hours before the screening.'
    },
    {
      question: 'How will I receive my tickets?',
      answer: 'After successful payment, you will receive a ticket reference number via email and SMS. This reference number will be validated at the screening entrance.'
    },
    {
      question: 'What if I lose my ticket reference number?',
      answer: 'Don\'t worry! You can retrieve your ticket reference number by checking your email or SMS. You can also contact our support team with your order details.'
    },
    {
      question: 'Can I transfer my ticket to someone else?',
      answer: 'Yes, most tickets can be transferred. Contact our support team with your ticket reference number and the recipient\'s details to process the transfer.'
    },
    {
      question: 'What happens if a screening is cancelled?',
      answer: 'If a screening is cancelled by the exhibitor, you will receive a full refund automatically within 5-7 business days. You will be notified via email and SMS.'
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Absolutely! All payments are processed through Paystack with 256-bit SSL encryption. We never store your payment information on our servers.'
    },
    {
      question: 'Can I buy tickets for multiple people?',
      answer: 'Yes, you can purchase multiple tickets in a single transaction. Simply adjust the quantity when selecting your ticket type.'
    },
    {
      question: 'Do you charge service fees?',
      answer: 'Service fees vary by screening and are clearly displayed before you complete your purchase. There are no hidden charges.'
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5]">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
              Find answers to common questions about African Art Network
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-surface rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <span className="text-base font-bold text-foreground pr-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i className={`ri-arrow-${openIndex === index ? 'up' : 'down'}-s-line text-[#FF0080] text-xl`}></i>
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center bg-surface rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Can't find the answer you're looking for? Our support team is here to help.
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
