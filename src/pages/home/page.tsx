import {
  ArrowRight,
  CalendarDays,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { publicApi } from "../../api/client";
import LoadingState from "../../components/common/LoadingState";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import EventCard from "../../components/public/EventCard";
import type { EventItem } from "../../types/api";

const fallbackHeroSlides = [
  {
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1800&q=80",
    trailerVideo: "",
    title: "Ghanaian film premieres",
    meta: "Cinema spotlight",
    detail: "Opening nights, local stories, and audience-ready ticketing.",
  },
  {
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80",
    trailerVideo: "",
    title: "Festival weekends",
    meta: "Film festival showcase",
    detail: "Curated film programmes built for discovery, ticketing, and fast gate access.",
  },
  {
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=80",
    trailerVideo: "",
    title: "Community screenings",
    meta: "Alternative venue programmes",
    detail: "Pop-up cinema nights, guestlists, and real-time order visibility.",
  },
];

const featureGrid = [
  {
    icon: CalendarDays,
    title: "Screening publishing",
    description: "Create screenings, manage ticket tiers, and push listings live from one dashboard.",
  },
  {
    icon: ReceiptText,
    title: "Fast checkout",
    description: "Collect customer details and process a clean payment flow across key methods.",
  },
  {
    icon: QrCode,
    title: "QR ticket delivery",
    description: "Every confirmed order includes scanner-ready ticket payloads for the gate.",
  },
  {
    icon: ShieldCheck,
    title: "Gate validation",
    description: "Admins can validate entry instantly and block duplicate check-ins on scan.",
  },
];

export default function HomePage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const heroVideoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    void publicApi
      .listEvents({ featured: true })
      .then(({ events: featuredEvents }) => setEvents(featuredEvents))
      .catch((requestError) =>
        setError(requestError instanceof Error ? requestError.message : "Could not load featured screenings")
      )
      .finally(() => setIsLoading(false));
  }, []);

  const heroSlides =
    events.length > 0
      ? events.map((event) => ({
          image: event.image,
          trailerVideo: event.trailerVideo,
          title: event.title,
          meta: `${event.city} • ${event.venue}`,
          detail: `${event.category} screenings with QR ticketing, live checkout, and gate validation.`,
        }))
      : fallbackHeroSlides;

  useEffect(() => {
    setActiveSlideIndex((currentIndex) => (currentIndex >= heroSlides.length ? 0 : currentIndex));
  }, [heroSlides.length]);

  useEffect(() => {
    const sliderTimer = window.setInterval(() => {
      setActiveSlideIndex((currentIndex) => (currentIndex + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(sliderTimer);
  }, [heroSlides.length]);

  useEffect(() => {
    heroVideoRefs.current.forEach((video, slideIndex) => {
      if (!video) return;

      const isActive = slideIndex === activeSlideIndex;
      video.muted = !isActive || isHeroMuted;
      video.volume = isActive && !isHeroMuted ? 1 : 0;

      if (isActive) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeSlideIndex, heroSlides.length, isHeroMuted]);

  const activeHeroSlide = heroSlides[activeSlideIndex] ?? heroSlides[0];

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[640px] items-center overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0">
          {heroSlides.map((slide, slideIndex) => (
            slide.trailerVideo ? (
              <video
                key={`${slide.title}-${slideIndex}`}
                ref={(element) => {
                  heroVideoRefs.current[slideIndex] = element;
                }}
                src={slide.trailerVideo}
                autoPlay
                muted={slideIndex !== activeSlideIndex || isHeroMuted}
                loop
                playsInline
                preload="auto"
                poster={slide.image}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                  slideIndex === activeSlideIndex ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
                aria-label={`${slide.title} trailer`}
              />
            ) : (
              <img
                key={`${slide.title}-${slideIndex}`}
                src={slide.image}
                alt={slide.title}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                  slideIndex === activeSlideIndex ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            )
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(233,169,61,0.24),transparent_34%),linear-gradient(90deg,rgba(14,10,6,0.82)_0%,rgba(14,10,6,0.68)_42%,rgba(14,10,6,0.38)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090603]/85 via-transparent to-[#090603]/20" />
        </div>

        {activeHeroSlide?.trailerVideo && (
          <button
            type="button"
            onClick={() => setIsHeroMuted((current) => !current)}
            className="absolute bottom-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-white shadow-xl backdrop-blur transition hover:bg-black dark:bg-[var(--pp-gold)] dark:text-[#0b1220] dark:hover:bg-[#e2a503] focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)]"
            aria-label={isHeroMuted ? "Unmute hero trailer" : "Mute hero trailer"}
            title={isHeroMuted ? "Unmute trailer" : "Mute trailer"}
          >
            {isHeroMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        )}

        <div className="section-frame relative">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)] backdrop-blur">
              <Sparkles size={14} />
              Inspired by modern African ticketing platforms
            </div>
            <h1 className="max-w-4xl text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              A full ticketing stack for film screenings, cinema nights, and venue operations.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Ghana Cinema Train gives attendees a polished discovery and checkout flow, while exhibitors get an Egotickets-style
              control room for inventory, orders, payouts, and QR gate scanning.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/screenings"
                className="pill-button gold-glow bg-[var(--pp-gold)] px-6 py-4 text-base text-[var(--pp-charcoal)]"
              >
                Explore screenings
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/for-exhibitors"
                className="pill-button bg-white/10 px-6 py-4 text-base text-white backdrop-blur hover:bg-white/20"
              >
                Sell tickets with us
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="section-frame">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Featured now</div>
              <h2 className="mt-2 text-4xl font-bold text-foreground">Live screenings ready for checkout</h2>
            </div>
            <Link to="/screenings" className="pill-button bg-[var(--pp-charcoal)] text-white">
              View full marketplace
              <ArrowRight size={16} />
            </Link>
          </div>

          {isLoading ? (
            <LoadingState label="Loading featured screenings..." />
          ) : error ? (
            <div className="surface-card px-6 py-12 text-center text-sm font-semibold text-red-500">{error}</div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="section-frame">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="surface-card p-8">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Operator toolkit</div>
              <h2 className="text-4xl font-bold text-foreground">Everything an event team needs to go from listing to gate.</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                The admin workspace takes cues from eGotickets: a focused dark dashboard, quick metrics, and operational
                pages that stay useful under pressure.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {featureGrid.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="surface-card p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--pp-charcoal)] text-[var(--pp-gold-soft)]">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
