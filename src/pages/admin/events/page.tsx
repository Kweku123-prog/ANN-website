import { PenSquare, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { adminApi } from "../../../api/client";
import EventEditor from "../../../components/admin/EventEditor";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import type { EventItem } from "../../../types/api";
import { formatCompactDate, formatCurrency } from "../../../utils/format";

export default function AdminEventsPage() {
  const { token } = useAdminAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadEvents = async () => {
    if (!token) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await adminApi.listEvents(token);
      setEvents(response.events);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load events");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadEvents();
  }, [token]);

  if (isLoading) {
    return <LoadingState label="Loading events..." />;
  }

  return (
    <div className="space-y-6">
      <div className="admin-card overflow-hidden">
        <div className="grid gap-5 px-6 py-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Event catalogue</div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">Create and merchandise events with a warmer storefront feel.</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
              Listings, pricing, and availability are presented more like a premium ticket storefront than a back-office CMS.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingEvent(null);
              setIsEditorOpen(true);
            }}
            className="pill-button rounded-full bg-[var(--pp-charcoal)] px-6 py-4 text-white"
          >
            <Plus size={16} />
            Create event
          </button>
        </div>
      </div>

      {error && <div className="admin-card px-6 py-4 text-sm font-semibold text-red-500">{error}</div>}

      <div className="grid gap-5 xl:grid-cols-2">
        {events.map((event) => (
          <div key={event.id} className="admin-card overflow-hidden">
            <div className="relative h-64 overflow-hidden">
              <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#c26c10]">
                {event.category}
              </div>
              <div className="absolute bottom-5 left-5">
                <div className="rounded-full bg-[var(--pp-charcoal)]/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pp-gold-soft)]">
                  {event.status}
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">{event.title}</h2>
                  <div className="mt-2 text-sm text-slate-500">
                    {event.city} • {formatCompactDate(event.date)}
                  </div>
                </div>
                <div className="rounded-full bg-[#fff1d6] px-4 py-2 text-sm font-bold text-[#c26c10]">
                  From {formatCurrency(event.stats.minPrice)}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="admin-soft px-4 py-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Sold</div>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{event.stats.totalSold}</div>
                </div>
                <div className="admin-soft px-4 py-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Available</div>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{event.stats.available}</div>
                </div>
                <div className="admin-soft px-4 py-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Tiers</div>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{event.ticketTiers.length}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingEvent(event);
                    setIsEditorOpen(true);
                  }}
                  className="pill-button bg-[var(--pp-charcoal)] text-white"
                >
                  <PenSquare size={16} />
                  Edit event
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!token) {
                      return;
                    }

                    const confirmed = window.confirm(`Delete "${event.title}"?`);
                    if (!confirmed) {
                      return;
                    }

                    try {
                      await adminApi.deleteEvent(token, event.id);
                      await loadEvents();
                    } catch (requestError) {
                      setError(requestError instanceof Error ? requestError.message : "Could not delete event");
                    }
                  }}
                  className="pill-button bg-red-50 text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <EventEditor
        event={editingEvent}
        isOpen={isEditorOpen}
        isSaving={isSaving}
        onClose={() => setIsEditorOpen(false)}
        onSubmit={async (payload) => {
          if (!token) {
            return;
          }

          setIsSaving(true);
          setError(null);

          try {
            await adminApi.saveEvent(token, payload, editingEvent?.id);
            setIsEditorOpen(false);
            setEditingEvent(null);
            await loadEvents();
          } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Could not save event");
          } finally {
            setIsSaving(false);
          }
        }}
      />
    </div>
  );
}
