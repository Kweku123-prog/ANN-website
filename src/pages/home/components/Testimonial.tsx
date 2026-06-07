export default function Testimonial() {
  return (
    <section className="py-32 bg-surface relative">
      {/* Decorative Element */}
      <div className="absolute top-12 left-12 w-32 h-32 opacity-10">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 50 Q 30 10, 50 50 T 90 50" stroke="#E8DCC8" strokeWidth="2" fill="none"/>
          <path d="M20 70 Q 40 30, 60 70 T 100 70" stroke="#E8DCC8" strokeWidth="2" fill="none"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-20">
        <div className="relative bg-[#000000] rounded-[32px] overflow-visible" style={{ marginLeft: '60px' }}>
          <div className="grid grid-cols-12 items-center">
            {/* Left - Portrait Image */}
            <div className="col-span-4 relative" style={{ marginLeft: '-100px' }}>
              <div className="w-full h-full">
                <img
                  src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20elegant%20sophisticated%20person%20in%20modern%20minimalist%20setting%20with%20neutral%20gray%20background%20natural%20lighting%20contemporary%20style%20confident%20expression%20high%20end%20photography%20vertical%20composition&width=280&height=400&seq=testimonial-001&orientation=portrait"
                  alt="Client Testimonial"
                  className="w-full h-full object-cover rounded-2xl"
                  style={{ width: '280px', height: '400px' }}
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className="col-span-8 py-20 pl-20 pr-16">
              <div className="mb-8">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 40C12 32 16 24 24 20V24C20 28 18 32 18 36C18 40 20 42 24 42C26 42 28 40 28 38C28 36 26 34 24 34C22 34 20 36 20 38C20 32 16 28 12 28V40Z" fill="#E8DCC8"/>
                  <path d="M36 40C36 32 40 24 48 20V24C44 28 42 32 42 36C42 40 44 42 48 42C50 42 52 40 52 38C52 36 50 34 48 34C46 34 44 36 44 38C44 32 40 28 36 28V40Z" fill="#E8DCC8"/>
                </svg>
              </div>
              <blockquote className="text-3xl text-white leading-relaxed mb-10" style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.5' }}>
                Working with Lumina transformed our entire living space. Their attention to detail and understanding of our vision resulted in a home that perfectly balances elegance with everyday comfort. Every piece they recommended has become a cherished part of our daily life.
              </blockquote>
              <div className="mb-12">
                <p className="text-base font-semibold text-white mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Sarah Mitchell
                </p>
                <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif', color: '#999999' }}>
                  Interior Design Enthusiast
                </p>
              </div>
              <div>
                <a href="#contact" className="inline-block px-8 py-3 bg-[#FFB8B8] text-[#0b1220] rounded-full text-sm font-semibold hover:bg-[#ff9999] transition-all whitespace-nowrap cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Share Your Story
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
