import {
  CalendarDays,
  Clock3,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  UserCircle2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { publicApi } from "../../api/client";
import LoadingState from "../../components/common/LoadingState";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import type { EventItem } from "../../types/api";
import { formatCurrency, formatEventDate, formatRelativeDate } from "../../utils/format";

function formatCompact(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export default function EventDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { customer } = useCustomerAuth();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [selectedTierId, setSelectedTierId] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    void publicApi
      .getEvent(id)
      .then(({ event: data }) => {
        setEvent(data);
        setSelectedTierId(data.ticketTiers[0]?.id ?? "");
      })
      .catch((requestError) =>
        setError(requestError instanceof Error ? requestError.message : "Could not load screening")
      )
      .finally(() => setIsLoading(false));
  }, [id]);

  const selectedTier = useMemo(
    () => event?.ticketTiers.find((tier) => tier.id === selectedTierId) ?? event?.ticketTiers[0] ?? null,
    [event, selectedTierId]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen pt-36">
        <div className="section-frame">
          <LoadingState label="Loading screening..." />
        </div>
      </div>
    );
  }

  if (!event || error) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="section-frame pt-36">
          <div className="surface-card px-6 py-12 text-center text-sm font-semibold text-red-500">
            {error ?? "Screening not found"}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const subtotal = (selectedTier?.price ?? 0) * quantity;
  const remaining = selectedTier ? selectedTier.quantity - selectedTier.sold : 0;

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32">
        <div className="section-frame">
          <div className="surface-card overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative min-h-[380px] overflow-hidden">
                {event.trailerVideo ? (
                  <video
                    src={event.trailerVideo}
                    autoPlay
                    muted={isHeroMuted}
                    loop
                    playsInline
                    preload="auto"
                    poster={event.image}
                    className="h-full w-full object-cover"
                    aria-label={`${event.title} trailer`}
                  />
                ) : (
                  <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                {event.trailerVideo && (
                  <button
                    type="button"
                    onClick={() => setIsHeroMuted((current) => !current)}
                    className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-white shadow-xl backdrop-blur transition hover:bg-black dark:bg-[var(--pp-gold)] dark:text-[#0b1220] dark:hover:bg-[#e2a503] focus:outline-none focus:ring-2 focus:ring-[var(--pp-gold)]"
                    aria-label={isHeroMuted ? `Unmute ${event.title} trailer` : `Mute ${event.title} trailer`}
                    title={isHeroMuted ? "Unmute trailer" : "Mute trailer"}
                  >
                    {isHeroMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="mb-3 inline-flex rounded-full bg-[var(--pp-gold)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--pp-charcoal)]">
                    {event.category}
                  </div>
                  <h1 className="max-w-3xl text-4xl font-bold text-white sm:text-5xl">{event.title}</h1>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/80">
                    <span>{formatRelativeDate(event.date)}</span>
                    <span>•</span>
                    <span>{event.city}</span>
                    <span>•</span>
                    <span>{event.status.replace("-", " ")}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Choose ticket type</div>

                <div className="space-y-3">
                  {event.ticketTiers.map((tier) => {
                    const available = tier.quantity - tier.sold;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          setSelectedTierId(tier.id);
                          setQuantity(1);
                        }}
                        className={`w-full rounded-[24px] border p-5 text-left transition ${
                          selectedTier?.id === tier.id
                            ? "border-[var(--pp-gold)] bg-[var(--pp-charcoal)] text-white"
                            : "border-line bg-surface hover:border-[var(--pp-gold)]/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="text-xl font-bold">{tier.name}</div>
                            <div className={`${selectedTier?.id === tier.id ? "text-slate-300" : "text-muted-foreground"} mt-1 text-sm`}>
                              {tier.description}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{formatCurrency(tier.price)}</div>
                            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{available} left</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-[28px] bg-surface-muted p-5">
                  <div className="mb-3 text-sm font-semibold text-muted-foreground">Quantity</div>
                  <div className="flex items-center justify-between rounded-full border border-line bg-surface px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted"
                    >
                      <Minus size={16} />
                    </button>
                    <div className="text-xl font-bold">{quantity}</div>
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.min(remaining || 1, value + 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="rounded-[28px] bg-[var(--pp-charcoal)] p-5 text-white">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>{selectedTier?.name}</span>
                    <span>{quantity} x</span>
                  </div>
                  <div className="mt-4 text-4xl font-bold">{formatCurrency(subtotal)}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-emerald-300">
                    <ShieldCheck size={16} />
                    Ticket is generated instantly after payment confirmation
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/checkout/${event.id}?tier=${selectedTier?.id ?? ""}&qty=${quantity}`)
                    }
                    className="mt-5 w-full rounded-full bg-[var(--pp-gold)] px-5 py-4 text-base font-semibold text-[var(--pp-charcoal)]"
                  >
                    {customer ? "Continue to checkout" : "Sign in to buy tickets"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-10">
        <div className="section-frame">
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <div className="surface-card p-6 sm:p-8">
                <h2 className="text-3xl font-bold text-foreground">About the screening</h2>
                <p className="mt-4 text-sm leading-8 text-muted-foreground">{event.description}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {event.highlights.map((highlight) => (
                    <div key={highlight} className="rounded-[20px] bg-surface-muted px-4 py-4 text-sm font-medium text-muted-foreground">
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>

              {event.trailerVideo && (
                <div className="surface-card p-6 sm:p-8">
                  <h2 className="text-3xl font-bold text-foreground">Trailer</h2>
                  <video
                    src={event.trailerVideo}
                    controls
                    preload="metadata"
                    poster={event.image}
                    className="mt-5 aspect-video w-full rounded-[24px] bg-black object-contain"
                  />
                </div>
              )}

              {!!event.gallery.length && (
                <div className="surface-card p-6 sm:p-8">
                  <h2 className="text-3xl font-bold text-foreground">Gallery</h2>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {event.gallery.map((image) => (
                      <img key={image} src={image} alt={event.title} className="h-60 w-full rounded-[24px] object-cover" />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-6">
              <div className="surface-card p-6">
                <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Screening details</div>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex gap-3">
                    <CalendarDays size={18} className="mt-1 text-[var(--pp-salmon)]" />
                    <div>
                      <div className="font-semibold text-foreground">{formatEventDate(event.date, event.time)}</div>
                      <div className="text-muted-foreground">{formatCompact(event.date)}</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock3 size={18} className="mt-1 text-[var(--pp-teal)]" />
                    <div>
                      <div className="font-semibold text-foreground">{event.time}</div>
                      <div className="text-muted-foreground">Doors open {event.doorsOpen || "1 hour before showtime"}</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin size={18} className="mt-1 text-[var(--pp-gold)]" />
                    <div>
                      <div className="font-semibold text-foreground">{event.venue}</div>
                      <div className="text-muted-foreground">{event.address}</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <UserCircle2 size={18} className="mt-1 text-muted-foreground" />
                    <div>
                      <div className="font-semibold text-foreground">{event.organizerName}</div>
                      <div className="text-muted-foreground">{event.organizerEmail}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-card p-6">
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Need another screening?</div>
                <h3 className="text-2xl font-bold text-foreground">Keep browsing the marketplace</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Switch screenings without losing the new branded ticketing experience.
                </p>
                <Link to="/screenings" className="mt-4 inline-flex rounded-full bg-[var(--pp-charcoal)] px-4 py-3 text-sm font-semibold text-white">
                  View all screenings
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
