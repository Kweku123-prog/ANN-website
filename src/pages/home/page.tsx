import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { publicApi } from "../../api/client";
import LoadingState from "../../components/common/LoadingState";
import { AdinkraSymbol } from "../../components/common/GhanaMotifs";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import EventCard from "../../components/public/EventCard";
import type { EventItem } from "../../types/api";

const fallbackHeroSlides = [
  {
    image: "/media/ghana-screenings/accra-new-wave.png",
    trailerVideo: "/media/ghana-screenings/accra-new-wave.mp4",
    title: "Accra New Wave Premiere",
    meta: "Cinema spotlight",
    detail: "A Ghanaian film premiere with rooftop cinema energy, filmmaker Q&A, and fast QR entry.",
  },
  {
    image: "/media/ghana-screenings/cape-coast-heritage.png",
    trailerVideo: "/media/ghana-screenings/cape-coast-heritage.mp4",
    title: "Cape Coast Heritage Documentary Night",
    meta: "Heritage documentary showcase",
    detail: "Outdoor documentary programming built around Ghanaian memory, place, and conversation.",
  },
  {
    image: "/media/ghana-screenings/kumasi-kente-stories.png",
    trailerVideo: "/media/ghana-screenings/kumasi-kente-stories.mp4",
    title: "Kumasi Kente Stories Screening",
    meta: "Community cinema programme",
    detail: "Family-friendly screenings with Ashanti colour, folklore, and live ticket operations.",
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
          detail: event.description,
        }))
      : fallbackHeroSlides;

  useEffect(() => {
    setActiveSlideIndex((currentIndex) => (currentIndex >= heroSlides.length ? 0 : currentIndex));
  }, [heroSlides.length]);

  const advanceHeroSlide = useCallback(() => {
    setActiveSlideIndex((currentIndex) => (currentIndex + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const previousHeroSlide = useCallback(() => {
    setActiveSlideIndex((currentIndex) => (currentIndex - 1 + heroSlides.length) % heroSlides.length);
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
  const hasActiveHeroSlide = Boolean(activeHeroSlide);
  const activeHeroTrailerVideo = activeHeroSlide?.trailerVideo;

  useEffect(() => {
    if (!hasActiveHeroSlide || activeHeroTrailerVideo) return undefined;

    const imageSlideTimer = window.setTimeout(advanceHeroSlide, 5000);
    return () => window.clearTimeout(imageSlideTimer);
  }, [hasActiveHeroSlide, activeHeroTrailerVideo, activeSlideIndex, advanceHeroSlide]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-72 pt-28 sm:pb-60 sm:pt-32 lg:pb-60 lg:pt-32">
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
                playsInline
                preload="auto"
                poster={slide.image}
                onEnded={() => {
                  if (slideIndex === activeSlideIndex) advanceHeroSlide();
                }}
                onError={() => {
                  if (slideIndex === activeSlideIndex) advanceHeroSlide();
                }}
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
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        </div>

        {activeHeroSlide?.trailerVideo && (
          <button
            type="button"
            onClick={() => setIsHeroMuted((current) => !current)}
            className="absolute bottom-5 right-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-white shadow-xl backdrop-blur transition hover:bg-black dark:bg-[var(--pp-gold)] dark:text-[#0b1220] dark:hover:bg-[#e2a503] focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)] sm:bottom-6 sm:right-6"
            aria-label={isHeroMuted ? "Unmute hero trailer" : "Mute hero trailer"}
            title={isHeroMuted ? "Unmute trailer" : "Mute trailer"}
          >
            {isHeroMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        )}

        <div className="section-frame pointer-events-none absolute inset-x-0 bottom-6 z-20 sm:bottom-8 lg:bottom-10">
          <div className="pointer-events-auto flex flex-col items-start gap-5">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--pp-gold-soft)] backdrop-blur sm:tracking-[0.28em]">
              <AdinkraSymbol name="nsoromma" className="h-4 w-4" />
              <span className="truncate">{activeHeroSlide?.meta ?? "Inspired by modern African ticketing platforms"}</span>
            </div>

            <div>
              <h1 className="max-w-4xl text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
                {activeHeroSlide?.title}
              </h1>
              <p className="mt-4 line-clamp-3 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                {activeHeroSlide?.detail}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/screenings"
                className="pill-button gold-glow justify-center bg-[var(--pp-gold)] px-6 py-4 text-base text-[var(--pp-charcoal)]"
              >
                Explore screenings
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/for-exhibitors"
                className="pill-button justify-center bg-white/10 px-6 py-4 text-base text-white backdrop-blur hover:bg-white/20"
              >
                Sell tickets with us
                <ArrowRight size={18} />
              </Link>
            </div>

            {heroSlides.length > 1 && (
              <div className="flex items-center gap-3" aria-label="Trailer slides">
                <button
                  type="button"
                  onClick={previousHeroSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white shadow-lg backdrop-blur transition hover:bg-black/55 focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)]"
                  aria-label="Previous trailer"
                  title="Previous trailer"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, slideIndex) => (
                    <button
                      key={`${slide.title}-indicator`}
                      type="button"
                      onClick={() => setActiveSlideIndex(slideIndex)}
                      className={`h-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)] ${
                        slideIndex === activeSlideIndex ? "w-8 bg-[var(--pp-gold)]" : "w-2.5 bg-white/45 hover:bg-white/75"
                      }`}
                      aria-label={`Show ${slide.title} trailer`}
                      aria-current={slideIndex === activeSlideIndex ? "true" : undefined}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={advanceHeroSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white shadow-lg backdrop-blur transition hover:bg-black/55 focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)]"
                  aria-label="Next trailer"
                  title="Next trailer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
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
