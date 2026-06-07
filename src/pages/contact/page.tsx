
import { useState } from 'react';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    try {
      const form = e.target as HTMLFormElement;
      const formDataToSend = new FormData(form);
      
      const response = await fetch('https://readdy.ai/api/form/d5t4j30396gdsp2ho090', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formDataToSend as any).toString(),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#0D9488] to-[#0F766E]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Get In Touch
            </h1>
            <p className="text-lg text-gray-100" style={{ fontFamily: 'Inter, sans-serif' }}>
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="bg-[#0A7A6F] rounded-2xl shadow-lg p-8 border border-white/10">
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6" data-readdy-form>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#085E56] border border-white/20 rounded-lg text-sm text-white placeholder-gray-300 outline-none focus:border-white/40 transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#085E56] border border-white/20 rounded-lg text-sm text-white placeholder-gray-300 outline-none focus:border-white/40 transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#085E56] border border-white/20 rounded-lg text-sm text-white placeholder-gray-300 outline-none focus:border-white/40 transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={(e) => {
                        if (e.target.value.length <= 500) {
                          setFormData({ ...formData, message: e.target.value });
                        }
                      }}
                      required
                      rows={6}
                      maxLength={500}
                      className="w-full px-4 py-3 bg-[#085E56] border border-white/20 rounded-lg text-sm text-white placeholder-gray-300 outline-none focus:border-white/40 transition-colors resize-none"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="Tell us more about your inquiry..."
                    />
                    <p className="text-xs text-gray-300 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {formData.message.length}/500 characters
                    </p>
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-900/30 border border-green-400/30 rounded-lg">
                      <p className="text-sm text-green-200" style={{ fontFamily: 'Inter, sans-serif' }}>
                        ✓ Thank you for contacting us! Your message has been sent to support@ghanacinematrain.gov.gh. We'll get back to you soon.
                      </p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-900/30 border border-red-400/30 rounded-lg">
                      <p className="text-sm text-red-200" style={{ fontFamily: 'Inter, sans-serif' }}>
                        ✗ Something went wrong. Please try again or email us directly at support@ghanacinematrain.gov.gh
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="w-full py-4 bg-surface text-[#0D9488] rounded-xl font-bold hover:bg-surface-muted hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#0A7A6F] rounded-2xl shadow-lg p-6 border border-white/10">
                <div className="w-12 h-12 flex items-center justify-center bg-surface rounded-lg mb-4">
                  <i className="ri-mail-line text-[#0D9488] text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Email Us
                </h3>
                <p className="text-sm text-gray-200 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Our team is here to help
                </p>
                <a href="mailto:support@ghanacinematrain.gov.gh" className="text-sm text-white hover:underline cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  support@ghanacinematrain.gov.gh
                </a>
              </div>

              <div className="bg-[#0A7A6F] rounded-2xl shadow-lg p-6 border border-white/10">
                <div className="w-12 h-12 flex items-center justify-center bg-surface rounded-lg mb-4">
                  <i className="ri-phone-line text-[#0D9488] text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Call Us
                </h3>
                <p className="text-sm text-gray-200 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Mon-Fri from 8am to 6pm
                </p>
                <a href="tel:+2330595555981" className="text-sm text-white hover:underline cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  +233 0595555981
                </a>
              </div>

              <div className="bg-[#0A7A6F] rounded-2xl shadow-lg p-6 border border-white/10">
                <div className="w-12 h-12 flex items-center justify-center bg-surface rounded-lg mb-4">
                  <i className="ri-map-pin-line text-[#0D9488] text-2xl"></i>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Visit Us
                </h3>
                <p className="text-sm text-gray-200" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Kumasi, Ghana
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
