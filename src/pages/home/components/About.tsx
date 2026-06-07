export default function About() {
  return (
    <section id="about" className="py-32 px-20 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-5 gap-24 items-center">
          {/* Left Column - Image */}
          <div className="col-span-2">
            <div className="mb-6">
              <span className="inline-block px-6 py-2 border border-gray-300 rounded-full text-xs font-medium text-muted-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                OUR STORY
              </span>
            </div>
            <div className="w-full h-full">
              <img
                src="https://readdy.ai/api/search-image?query=sophisticated%20modern%20minimalist%20interior%20design%20showroom%20with%20elegant%20furniture%20pieces%20warm%20natural%20lighting%20clean%20lines%20neutral%20beige%20cream%20tones%20simple%20uncluttered%20background%20professional%20architectural%20photography%20high%20end%20luxury%20aesthetic%20contemporary%20style%20vertical%20composition&width=600&height=800&seq=about-img-001&orientation=portrait"
                alt="About Us"
                className="w-full h-full object-cover rounded-3xl"
                style={{ aspectRatio: '3/4' }}
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="col-span-3 flex flex-col justify-center">
            <h2 className="text-6xl font-bold mb-8 leading-tight" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em', color: '#000000' }}>
              Crafting Spaces<br />
              That Inspire<br />
              Daily Living
            </h2>
            <div className="space-y-6 mb-12">
              <p className="text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#666666', lineHeight: '1.8' }}>
                For over a decade, we've been dedicated to curating exceptional pieces that transform houses into homes. Our philosophy centers on the belief that great design should be both beautiful and functional, creating environments that enhance everyday life.
              </p>
              <p className="text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#666666', lineHeight: '1.8' }}>
                Each item in our collection is carefully selected for its quality, craftsmanship, and timeless appeal. We partner with artisans and designers who share our commitment to sustainability and excellence, ensuring every piece tells a story worth sharing.
              </p>
            </div>
            <div>
              <a href="#features" className="inline-block px-9 py-3.5 bg-[#2C1810] text-white rounded-lg text-sm font-semibold hover:bg-[#1a0e09] transition-all whitespace-nowrap cursor-pointer" style={{ fontFamily: 'Inter, sans-serif' }}>
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
