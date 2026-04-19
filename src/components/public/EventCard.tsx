import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import type { EventItem } from "../../types/api";
import { formatCurrency, formatEventDate } from "../../utils/format";

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="surface-card overflow-hidden">
      <div className="relative h-56 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-[var(--pp-charcoal)]/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pp-gold-soft)]">
          {event.category}
        </div>
        {event.featured && (
          <div className="absolute right-4 top-4 rounded-full bg-[var(--pp-gold)] px-3 py-1 text-xs font-bold text-[var(--pp-charcoal)]">
            Featured
          </div>
        )}
      </div>

      <div className="space-y-5 p-6">
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            {event.city} • {event.status.replace("-", " ")}
          </div>
          <Link
            to={`/event/${event.id}`}
            className="block text-2xl font-bold text-slate-900 transition-colors hover:text-[var(--pp-salmon)]"
          >
            {event.title}
          </Link>
          <p className="line-clamp-2 text-sm leading-6 text-slate-500">{event.description}</p>
        </div>

        <div className="space-y-3 text-sm text-slate-600">
          <div className="flex items-center gap-3">
            <CalendarDays size={16} className="text-[var(--pp-salmon)]" />
            <span>{formatEventDate(event.date, event.time)}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-[var(--pp-teal)]" />
            <span>{event.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/5 pt-4">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">From</div>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(event.stats.minPrice)}</div>
          </div>
          <Link to={`/event/${event.id}`} className="pill-button bg-[var(--pp-charcoal)] text-white hover:bg-black">
            <Ticket size={16} />
            Get tickets
          </Link>
        </div>
      </div>
    </article>
  );
}
