import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FFF9E6] to-[#FFE6F5] dark:from-[#14181f] dark:to-[#1d232d]">
      <div className="max-w-7xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
          Ready to Experience Amazing Screenings?
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
          Join cinema audiences who trust African Art Network for seamless ticket booking and unforgettable film experiences
        </p>
        <Link
          to="/screenings"
          className="px-10 py-4 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-full text-lg font-bold hover:from-[#0D9488] hover:to-[#0F766E] hover:shadow-2xl hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Get Started Now
        </Link>
      </div>
    </section>
  );
}
