import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://readdy.ai/api/search-image?query=vibrant%20energetic%20african%20music%20festival%20concert%20crowd%20celebration%20colorful%20stage%20lights%20dynamic%20atmosphere%20joyful%20people%20dancing%20modern%20event%20photography%20bright%20colors%20exciting%20entertainment%20scene&width=1920&height=1080&seq=hero-bg-001&orientation=landscape"
          alt="Event Background"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32 text-center w-full">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
          Experience Live Events
          <br />
          <span className="text-[#FDB913]">Like Never Before</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
          Discover and book tickets to the hottest concerts, festivals, sports events, and more across Africa
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/events"
            className="px-8 py-4 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full text-lg font-bold hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-2xl hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Browse Events
          </Link>
          <a
            href="#features"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full text-lg font-bold hover:bg-white/20 hover:border-white/50 transition-all whitespace-nowrap cursor-pointer"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
