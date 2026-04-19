import { Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { EventItem } from "../../types/api";

type TierDraft = {
  id?: string;
  name: string;
  description: string;
  price: string;
  quantity: string;
  sold: string;
  perks: string;
};

type EventFormState = {
  title: string;
  category: string;
  status: EventItem["status"];
  featured: boolean;
  city: string;
  venue: string;
  address: string;
  date: string;
  time: string;
  doorsOpen: string;
  image: string;
  gallery: string;
  description: string;
  highlights: string;
  organizerName: string;
  organizerEmail: string;
  sponsor: string;
  capacity: string;
  ticketTiers: TierDraft[];
};

const defaultState: EventFormState = {
  title: "",
  category: "Music",
  status: "draft",
  featured: false,
  city: "",
  venue: "",
  address: "",
  date: "",
  time: "",
  doorsOpen: "",
  image: "",
  gallery: "",
  description: "",
  highlights: "",
  organizerName: "",
  organizerEmail: "",
  sponsor: "",
  capacity: "500",
  ticketTiers: [
    {
      name: "Standard",
      description: "Main access ticket",
      price: "80",
      quantity: "300",
      sold: "0",
      perks: "Main bowl access\nGeneral entry",
    },
  ],
};

function toFormState(event?: EventItem | null): EventFormState {
  if (!event) {
    return defaultState;
  }

  return {
    title: event.title,
    category: event.category,
    status: event.status,
    featured: event.featured,
    city: event.city,
    venue: event.venue,
    address: event.address,
    date: event.date,
    time: event.time,
    doorsOpen: event.doorsOpen ?? "",
    image: event.image,
    gallery: event.gallery.join("\n"),
    description: event.description,
    highlights: event.highlights.join("\n"),
    organizerName: event.organizerName,
    organizerEmail: event.organizerEmail,
    sponsor: event.sponsor ?? "",
    capacity: String(event.capacity),
    ticketTiers: event.ticketTiers.map((tier) => ({
      id: tier.id,
      name: tier.name,
      description: tier.description,
      price: String(tier.price),
      quantity: String(tier.quantity),
      sold: String(tier.sold),
      perks: tier.perks.join("\n"),
    })),
  };
}

function splitMultiline(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function EventEditor({
  event,
  isOpen,
  isSaving,
  onClose,
  onSubmit,
}: {
  event?: EventItem | null;
  isOpen: boolean;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: Partial<EventItem>) => Promise<void>;
}) {
  const [form, setForm] = useState<EventFormState>(defaultState);

  useEffect(() => {
    setForm(toFormState(event));
  }, [event, isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-[rgba(15,18,23,0.25)] p-4 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-5xl flex-col overflow-hidden rounded-[34px] border border-black/5 bg-[#fbf7ee] text-slate-900 shadow-[0_40px_100px_rgba(15,18,23,0.18)]">
        <div className="h-3 bg-gradient-to-r from-[#f4a43b] via-[#ffbe55] to-[#f08932]" />
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c26c10]">
              {event ? "Edit event" : "Create event"}
            </div>
            <h2 className="text-3xl font-bold">{event ? event.title : "New launch"}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white hover:bg-[#fff7e7]"
          >
            <X size={18} />
          </button>
        </div>

        <form
          id="event-editor-form"
          className="grid flex-1 gap-0 overflow-hidden lg:grid-cols-[1fr_340px]"
          onSubmit={async (eventSubmit) => {
            eventSubmit.preventDefault();
            await onSubmit({
              title: form.title,
              category: form.category,
              status: form.status,
              featured: form.featured,
              city: form.city,
              venue: form.venue,
              address: form.address,
              date: form.date,
              time: form.time,
              doorsOpen: form.doorsOpen,
              image: form.image,
              gallery: splitMultiline(form.gallery),
              description: form.description,
              highlights: splitMultiline(form.highlights),
              organizerName: form.organizerName,
              organizerEmail: form.organizerEmail,
              sponsor: form.sponsor,
              capacity: Number(form.capacity),
              ticketTiers: form.ticketTiers.map((tier) => ({
                id: tier.id,
                name: tier.name,
                description: tier.description,
                price: Number(tier.price),
                quantity: Number(tier.quantity),
                sold: Number(tier.sold),
                perks: splitMultiline(tier.perks),
              })),
            });
          }}
        >
          <div className="overflow-y-auto px-6 py-6">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { label: "Title", key: "title" },
                { label: "Category", key: "category" },
                { label: "City", key: "city" },
                { label: "Venue", key: "venue" },
                { label: "Date", key: "date", type: "date" },
                { label: "Start time", key: "time", type: "time" },
                { label: "Doors open", key: "doorsOpen", type: "time" },
                { label: "Capacity", key: "capacity", type: "number" },
                { label: "Organizer name", key: "organizerName" },
                { label: "Organizer email", key: "organizerEmail", type: "email" },
                { label: "Sponsor", key: "sponsor" },
                { label: "Image URL", key: "image" },
              ].map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">{field.label}</span>
                  <input
                    type={field.type ?? "text"}
                    value={form[field.key as keyof EventFormState] as string}
                    onChange={(inputEvent) =>
                      setForm((current) => ({
                        ...current,
                        [field.key]: inputEvent.target.value,
                      }))
                    }
                    className="w-full rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#f4a43b]"
                  />
                </label>
              ))}
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Address</span>
              <input
                value={form.address}
                onChange={(inputEvent) => setForm((current) => ({ ...current, address: inputEvent.target.value }))}
                className="w-full rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
              />
            </label>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Status</span>
                <select
                  value={form.status}
                  onChange={(inputEvent) =>
                    setForm((current) => ({
                      ...current,
                      status: inputEvent.target.value as EventItem["status"],
                    }))
                  }
                  className="w-full rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="sold-out">Sold out</option>
                  <option value="completed">Completed</option>
                </select>
              </label>

              <label className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-slate-700 md:mt-10">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(inputEvent) => setForm((current) => ({ ...current, featured: inputEvent.target.checked }))}
                  className="h-5 w-5 rounded border-black/10 bg-white"
                />
                Show as featured event
              </label>
            </div>

            <div className="mt-4 grid gap-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Description</span>
                <textarea
                  value={form.description}
                  onChange={(inputEvent) => setForm((current) => ({ ...current, description: inputEvent.target.value }))}
                  rows={5}
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Highlights (one per line)</span>
                <textarea
                  value={form.highlights}
                  onChange={(inputEvent) => setForm((current) => ({ ...current, highlights: inputEvent.target.value }))}
                  rows={4}
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Gallery image URLs (one per line)</span>
                <textarea
                  value={form.gallery}
                  onChange={(inputEvent) => setForm((current) => ({ ...current, gallery: inputEvent.target.value }))}
                  rows={4}
                  className="w-full rounded-3xl border border-black/5 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                />
              </label>
            </div>
          </div>

          <div className="border-l border-black/5 bg-[#fff8eb] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Inventory</div>
                <h3 className="text-2xl font-bold">Ticket tiers</h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    ticketTiers: [
                      ...current.ticketTiers,
                      {
                        name: "VIP",
                        description: "",
                        price: "150",
                        quantity: "100",
                        sold: "0",
                        perks: "",
                      },
                    ],
                  }))
                }
                className="pill-button bg-[var(--pp-charcoal)] text-white hover:bg-black"
              >
                <Plus size={16} />
                Add tier
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto pb-4">
              {form.ticketTiers.map((tier, index) => (
                <div key={`${tier.id ?? "new"}-${index}`} className="rounded-[28px] border border-black/5 bg-white p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-sm font-semibold text-slate-900">Tier {index + 1}</div>
                    {form.ticketTiers.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm((current) => ({
                            ...current,
                            ticketTiers: current.ticketTiers.filter((_, tierIndex) => tierIndex !== index),
                          }))
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: "Name", key: "name" },
                      { label: "Description", key: "description" },
                      { label: "Price", key: "price", type: "number" },
                      { label: "Quantity", key: "quantity", type: "number" },
                      { label: "Already sold", key: "sold", type: "number" },
                    ].map((field) => (
                      <label key={field.key} className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                          {field.label}
                        </span>
                        <input
                          type={field.type ?? "text"}
                          value={tier[field.key as keyof TierDraft] as string}
                          onChange={(inputEvent) =>
                            setForm((current) => ({
                              ...current,
                              ticketTiers: current.ticketTiers.map((entry, tierIndex) =>
                                tierIndex === index ? { ...entry, [field.key]: inputEvent.target.value } : entry
                              ),
                            }))
                          }
                          className="w-full rounded-2xl border border-black/5 bg-[#fff8eb] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                        />
                      </label>
                    ))}

                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        Perks
                      </span>
                      <textarea
                        value={tier.perks}
                        onChange={(inputEvent) =>
                          setForm((current) => ({
                            ...current,
                            ticketTiers: current.ticketTiers.map((entry, tierIndex) =>
                              tierIndex === index ? { ...entry, perks: inputEvent.target.value } : entry
                            ),
                          }))
                        }
                        rows={4}
                        className="w-full rounded-3xl border border-black/5 bg-[#fff8eb] px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-[#fff7e7]"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="event-editor-form"
                disabled={isSaving}
                className="flex-1 rounded-2xl bg-[var(--pp-charcoal)] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? "Saving..." : event ? "Save changes" : "Create event"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
