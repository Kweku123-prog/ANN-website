import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Ticket,
} from "lucide-react";
import { useEffect, useState } from "react";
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
    title: "Afrobeats arena nights",
    meta: "Concert spotlight",
    detail: "Packed venues, headline acts, and live stage energy.",
  },
  {
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80",
    title: "Festival weekends",
    meta: "Multi-stage experience",
    detail: "Outdoor culture events built for discovery, ticketing, and fast gate access.",
  },
  {
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=80",
    title: "Nightlife launches",
    meta: "Club and lounge events",
    detail: "Premium release drops, guestlists, and real-time order visibility.",
  },
];

const featureGrid = [
  {
    icon: CalendarDays,
    title: "Event publishing",
    description: "Create events, manage ticket tiers, and push listings live from one dashboard.",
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

  useEffect(() => {
    void publicApi
      .listEvents({ featured: true })
      .then(({ events: featuredEvents }) => setEvents(featuredEvents))
      .catch((requestError) =>
        setError(requestError instanceof Error ? requestError.message : "Could not load featured events")
      )
      .finally(() => setIsLoading(false));
  }, []);

  const heroSlides =
    events.length > 0
      ? events.map((event) => ({
          image: event.image,
          title: event.title,
          meta: `${event.city} • ${event.venue}`,
          detail: `${event.category} experiences with QR ticketing, live checkout, and gate validation.`,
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

  const activeSlide = heroSlides[activeSlideIndex];

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden pb-24 pt-36">
        <div className="absolute inset-0">
          {heroSlides.map((slide, slideIndex) => (
            <img
              key={`${slide.title}-${slideIndex}`}
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                slideIndex === activeSlideIndex ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(233,169,61,0.24),transparent_34%),linear-gradient(90deg,rgba(14,10,6,0.82)_0%,rgba(14,10,6,0.68)_42%,rgba(14,10,6,0.38)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090603]/85 via-transparent to-[#090603]/20" />
        </div>

        <div className="section-frame relative">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)] backdrop-blur">
                <Sparkles size={14} />
                Inspired by modern African ticketing platforms
              </div>
              <h1 className="max-w-4xl text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                A full ticketing stack for live events, launch nights, and venue operations.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                PulsePass gives attendees a polished discovery and checkout flow, while organizers get an Egotickets-style
                control room for inventory, orders, payouts, and QR gate scanning.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/events"
                  className="pill-button gold-glow bg-[var(--pp-gold)] px-6 py-4 text-base text-[var(--pp-charcoal)]"
                >
                  Explore events
                  <ArrowRight size={18} />
                </Link>
                <Link to="/admin/login" className="pill-button bg-[var(--pp-charcoal)] px-6 py-4 text-base text-white">
                  Open admin console
                  <BarChart3 size={18} />
                </Link>
              </div>
            </div>

            <div className="relative z-10 flex min-h-[560px] items-end justify-end">
              <div className="w-full max-w-[520px] space-y-4">
                <div className="flex items-start justify-between gap-4 rounded-[28px] border border-white/10 bg-black/35 p-5 backdrop-blur">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--pp-gold-soft)]">
                      <Ticket size={14} />
                      {activeSlide.meta}
                    </div>
                    <h2 className="mt-4 text-3xl font-bold text-white">{activeSlide.title}</h2>
                    <p className="mt-3 max-w-md text-sm leading-7 text-slate-200">{activeSlide.detail}</p>
                  </div>
                  <div className="flex gap-2 pt-1">
                    {heroSlides.map((slide, slideIndex) => (
                      <button
                        key={`${slide.title}-dot`}
                        type="button"
                        aria-label={`Show slide ${slideIndex + 1}`}
                        onClick={() => setActiveSlideIndex(slideIndex)}
                        className={`h-2.5 rounded-full transition-all ${
                          slideIndex === activeSlideIndex ? "w-10 bg-[var(--pp-gold)]" : "w-2.5 bg-white/35"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-black/35 p-5 backdrop-blur">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    <Sparkles size={14} />
                    Featured event background
                  </div>
                  <p className="text-sm leading-7 text-slate-200">
                    The hero rotates through concert and event imagery so the landing page feels like a live marketplace
                    instead of an analytics screen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="section-frame">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Featured now</div>
              <h2 className="mt-2 text-4xl font-bold text-slate-900">Live events ready for checkout</h2>
            </div>
            <Link to="/events" className="pill-button bg-[var(--pp-charcoal)] text-white">
              View full marketplace
              <ArrowRight size={16} />
            </Link>
          </div>

          {isLoading ? (
            <LoadingState label="Loading featured events..." />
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
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Operator toolkit</div>
              <h2 className="text-4xl font-bold text-slate-900">Everything an event team needs to go from listing to gate.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-500">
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
                    <h3 className="text-2xl font-bold text-slate-900">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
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
