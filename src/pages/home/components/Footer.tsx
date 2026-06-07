import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="bg-surface px-5 pb-5">
      <div className="bg-[#0D0D12] rounded-3xl px-16 py-16 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute bottom-0 left-0 right-0 text-[120px] font-bold opacity-5 text-[#1A1A1F] text-center" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.1em' }}>
          LUMINA
        </div>

        <div className="relative grid grid-cols-12 gap-12">
          {/* Column 1 - Brand CTA */}
          <div className="col-span-4">
            <h3 className="text-4xl font-bold text-white leading-tight mb-20" style={{ fontFamily: 'Inter, sans-serif' }}>
              Let's Create<br />Something Beautiful
            </h3>
          </div>

          {/* Column 2 - Navigation */}
          <div className="col-span-2">
            <h4 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-6">
              <li>
                <a href="#about" className="text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  About Us
                </a>
              </li>
              <li>
                <a href="#features" className="text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Our Services
                </a>
              </li>
              <li>
                <a href="#products" className="text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Collections
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Social Media */}
          <div className="col-span-2">
            <h4 className="text-base font-semibold text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Follow Us
            </h4>
            <ul className="space-y-5">
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <i className="ri-instagram-line text-xl w-5 h-5 flex items-center justify-center"></i>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <i className="ri-youtube-line text-xl w-5 h-5 flex items-center justify-center"></i>
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-[#AAAAAA] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <i className="ri-facebook-circle-line text-xl w-5 h-5 flex items-center justify-center"></i>
                  <span>Facebook</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="col-span-4">
            <p className="text-sm text-white leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.5' }}>
              Subscribe to our newsletter for design inspiration and exclusive offers.
            </p>
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-5 py-3 pr-14 bg-[#1A1A1F] border border-[#333333] rounded-full text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#555555] transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-surface rounded-full flex items-center justify-center hover:bg-surface-muted transition-colors cursor-pointer"
              >
                <i className="ri-arrow-right-line text-lg text-foreground w-4 h-4 flex items-center justify-center"></i>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative mt-16 pt-8 border-t border-[#222222] flex items-center justify-between">
          <p className="text-sm text-[#666666]" style={{ fontFamily: 'Inter, sans-serif' }}>
            © 2024 Lumina. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text-[#666666] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[#666666] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
              Terms of Service
            </a>
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-sm text-[#666666] hover:text-white transition-colors cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
