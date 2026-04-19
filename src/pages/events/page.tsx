import { Search, SlidersHorizontal } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { publicApi } from "../../api/client";
import EmptyState from "../../components/common/EmptyState";
import LoadingState from "../../components/common/LoadingState";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import EventCard from "../../components/public/EventCard";
import type { EventItem } from "../../types/api";

const defaultCategories = ["all", "Music", "Business", "Food", "Sports", "Arts"];

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const deferredSearch = useDeferredValue(searchQuery);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    void publicApi
      .listEvents({
        search: deferredSearch,
        category: selectedCategory === "all" ? undefined : selectedCategory,
      })
      .then(({ events: results }) => setEvents(results))
      .catch((requestError) =>
        setError(requestError instanceof Error ? requestError.message : "Could not load events")
      )
      .finally(() => setIsLoading(false));
  }, [deferredSearch, selectedCategory]);

  const categories = useMemo(
    () => Array.from(new Set([...defaultCategories, ...events.map((event) => event.category)])).filter(Boolean),
    [events]
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pb-14 pt-36">
        <div className="section-frame">
          <div className="surface-card overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
              <div>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Marketplace</div>
                <h1 className="text-5xl font-bold text-slate-900">
                  Discover ticketed experiences your audience can buy now.
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                  Search concerts, conferences, food activations, and community events. Checkout is backed by the new
                  TypeScript + MongoDB API in this repo.
                </p>
              </div>

              <div className="rounded-[28px] bg-[var(--pp-charcoal)] p-6 text-white">
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pp-gold-soft)]">
                  Need operator access?
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  Head to the admin workspace to create events, review orders, and scan tickets live.
                </p>
                <a
                  href="/admin/login"
                  className="mt-4 inline-flex rounded-full bg-[var(--pp-gold)] px-4 py-2 text-sm font-semibold text-[var(--pp-charcoal)]"
                >
                  Open dashboard
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="flex items-center gap-3 rounded-full border border-black/5 bg-white px-5 py-4 shadow-sm">
                <Search size={18} className="text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search by event title, city, or venue"
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>
              <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-3 text-sm font-semibold text-slate-500">
                  <SlidersHorizontal size={16} />
                  Filter
                </div>
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-3 text-sm font-semibold transition ${
                      selectedCategory === category ? "bg-[var(--pp-charcoal)] text-white" : "bg-white text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {category === "all" ? "All" : category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="section-frame">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-500">
              {isLoading ? "Loading" : events.length} event{events.length === 1 ? "" : "s"} found
            </div>
          </div>

          {isLoading ? (
            <LoadingState label="Loading events..." />
          ) : error ? (
            <div className="surface-card px-6 py-12 text-center text-sm font-semibold text-red-500">{error}</div>
          ) : events.length === 0 ? (
            <EmptyState
              title="No events match that filter"
              description="Try another category, widen the search, or publish more events from the admin dashboard."
            />
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
