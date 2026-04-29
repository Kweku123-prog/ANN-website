import { ImagePlus, Loader2, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { adminApi } from "../../api/client";
import { useAdminAuth } from "../../context/AdminAuthContext";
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
  gallery: string[];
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
  gallery: [],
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
  if (!event) return defaultState;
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
    gallery: [...event.gallery],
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-stretch bg-[rgba(11,18,32,0.5)] p-3 backdrop-blur-sm sm:p-6">
      <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
          <div>
            <span className="ego-badge ego-badge-brand">{event ? "Edit event" : "New event"}</span>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-[#0b1220]">
              {event ? event.title : "Create a new event"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#6b7280] transition hover:bg-[#f3f4f6] hover:text-[#0b1220]"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form
          id="event-editor-form"
          className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[1fr_360px] lg:overflow-hidden"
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
              gallery: form.gallery,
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
          <div className="space-y-6 px-6 py-6 lg:min-h-0 lg:overflow-y-auto">
            <section>
              <h3 className="ego-eyebrow">Cover image</h3>
              <ImageUploadField
                value={form.image}
                onChange={(url) => setForm((current) => ({ ...current, image: url }))}
              />
            </section>

            <section>
              <h3 className="ego-eyebrow">Basics</h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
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
                ].map((field) => (
                  <label key={field.key} className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">{field.label}</span>
                    <input
                      type={field.type ?? "text"}
                      value={form[field.key as keyof EventFormState] as string}
                      onChange={(inputEvent) =>
                        setForm((current) => ({
                          ...current,
                          [field.key]: inputEvent.target.value,
                        }))
                      }
                      className="ego-input"
                    />
                  </label>
                ))}
              </div>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">Address</span>
                <input
                  value={form.address}
                  onChange={(inputEvent) =>
                    setForm((current) => ({ ...current, address: inputEvent.target.value }))
                  }
                  className="ego-input"
                />
              </label>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">Status</span>
                  <select
                    value={form.status}
                    onChange={(inputEvent) =>
                      setForm((current) => ({
                        ...current,
                        status: inputEvent.target.value as EventItem["status"],
                      }))
                    }
                    className="ego-input"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="sold-out">Sold out</option>
                    <option value="completed">Completed</option>
                  </select>
                </label>

                <label className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#0b1220]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(inputEvent) =>
                      setForm((current) => ({ ...current, featured: inputEvent.target.checked }))
                    }
                    className="h-4 w-4 rounded border-[rgba(11,18,32,0.2)] text-[var(--pp-gold)] focus:ring-[var(--pp-gold)]"
                  />
                  Show as featured event
                </label>
              </div>
            </section>

            <section>
              <h3 className="ego-eyebrow">Story</h3>
              <div className="mt-3 grid gap-4">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">Description</span>
                  <textarea
                    value={form.description}
                    onChange={(inputEvent) =>
                      setForm((current) => ({ ...current, description: inputEvent.target.value }))
                    }
                    rows={5}
                    className="ego-input resize-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">
                    Highlights <span className="font-normal text-[#9aa3b2]">(one per line)</span>
                  </span>
                  <textarea
                    value={form.highlights}
                    onChange={(inputEvent) =>
                      setForm((current) => ({ ...current, highlights: inputEvent.target.value }))
                    }
                    rows={4}
                    className="ego-input resize-none"
                  />
                </label>

                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">Gallery</span>
                  <GalleryUploadField
                    value={form.gallery}
                    onChange={(next) => setForm((current) => ({ ...current, gallery: next }))}
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col border-t border-[rgba(11,18,32,0.06)] bg-[#fafafa] lg:min-h-0 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between border-b border-[rgba(11,18,32,0.06)] px-5 py-4">
              <div>
                <h3 className="ego-eyebrow">Inventory</h3>
                <h4 className="mt-1 text-base font-bold text-[#0b1220]">Ticket tiers</h4>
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
                className="ego-btn-secondary !py-1.5 !px-3 text-xs"
              >
                <Plus size={14} /> Add
              </button>
            </div>

            <div className="space-y-3 p-5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
              {form.ticketTiers.map((tier, index) => (
                <div
                  key={`${tier.id ?? "new"}-${index}`}
                  className="rounded-xl border border-[rgba(11,18,32,0.08)] bg-white p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="text-xs font-bold uppercase tracking-wide text-[#6b7280]">
                      Tier {index + 1}
                    </div>
                    {form.ticketTiers.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm((current) => ({
                            ...current,
                            ticketTiers: current.ticketTiers.filter((_, tierIndex) => tierIndex !== index),
                          }))
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-md text-[#9aa3b2] transition hover:bg-[#fef2f2] hover:text-[#dc2626]"
                        aria-label="Remove tier"
                      >
                        <Trash2 size={14} />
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
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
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
                          className="ego-input !py-2"
                        />
                      </label>
                    ))}

                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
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
                        rows={3}
                        className="ego-input resize-none !py-2"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="sticky bottom-0 z-10 flex gap-2 border-t border-[rgba(11,18,32,0.06)] bg-[#fafafa] p-4 lg:static">
              <button type="button" onClick={onClose} className="ego-btn-secondary flex-1">
                Cancel
              </button>
              <button
                type="submit"
                form="event-editor-form"
                disabled={isSaving}
                className="ego-btn-primary flex-1"
              >
                {isSaving ? "Saving..." : event ? "Save" : "Create"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function GalleryUploadField({
  value,
  onChange,
}: {
  value: string[];
  onChange: (next: string[]) => void;
}) {
  const { token } = useAdminAuth();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const pickFiles = async (files: File[]) => {
    if (!token) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    const valid: File[] = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setError("Only image files are allowed");
        continue;
      }
      if (file.size > 8 * 1024 * 1024) {
        setError("Each image must be smaller than 8 MB");
        continue;
      }
      valid.push(file);
    }
    if (valid.length === 0) return;

    setError(null);
    setUploadingCount((current) => current + valid.length);

    const uploaded: string[] = [];
    await Promise.all(
      valid.map(async (file) => {
        try {
          const { url } = await adminApi.uploadImage(token, file);
          uploaded.push(url);
        } catch (uploadError) {
          setError(uploadError instanceof Error ? uploadError.message : "Upload failed");
        } finally {
          setUploadingCount((current) => Math.max(0, current - 1));
        }
      })
    );

    if (uploaded.length > 0) {
      onChange([...value, ...uploaded]);
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(inputEvent) => {
          const files = Array.from(inputEvent.target.files ?? []);
          if (files.length) void pickFiles(files);
          inputEvent.target.value = "";
        }}
      />

      {value.length === 0 && uploadingCount === 0 ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[rgba(11,18,32,0.15)] bg-[#fafafa] px-6 py-8 text-center transition hover:border-[var(--pp-gold)] hover:bg-[#fff7f3]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff1ea] text-[#c2410c]">
            <ImagePlus size={18} />
          </div>
          <span className="text-sm font-semibold text-[#0b1220]">Upload gallery images</span>
          <span className="text-xs text-[#6b7280]">Select one or more · PNG, JPG, WebP · 8 MB each</span>
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {value.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="group relative overflow-hidden rounded-xl border border-[rgba(11,18,32,0.08)] bg-[#0b1220]"
            >
              <img src={url} alt={`Gallery ${index + 1}`} className="h-28 w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
                className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition hover:bg-red-500 group-hover:opacity-100"
                aria-label="Remove image"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {Array.from({ length: uploadingCount }).map((_, index) => (
            <div
              key={`uploading-${index}`}
              className="flex h-28 items-center justify-center rounded-xl border border-dashed border-[rgba(11,18,32,0.15)] bg-[#fafafa]"
            >
              <Loader2 size={18} className="animate-spin text-[var(--pp-gold)]" />
            </div>
          ))}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[rgba(11,18,32,0.15)] bg-[#fafafa] text-[#6b7280] transition hover:border-[var(--pp-gold)] hover:bg-[#fff7f3] hover:text-[var(--pp-gold)]"
          >
            <Plus size={18} />
            <span className="text-xs font-semibold">Add more</span>
          </button>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-[rgba(220,38,38,0.18)] bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c]">
          {error}
        </div>
      )}
    </div>
  );
}

function ImageUploadField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const { token } = useAdminAuth();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickFile = (file: File) => {
    if (!token) {
      setError("Your session has expired. Please sign in again.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Image must be smaller than 8 MB");
      return;
    }

    setError(null);
    setUploading(true);
    adminApi
      .uploadImage(token, file)
      .then(({ url }) => {
        onChange(url);
      })
      .catch((uploadError: unknown) => {
        setError(uploadError instanceof Error ? uploadError.message : "Upload failed");
      })
      .finally(() => {
        setUploading(false);
      });
  };

  return (
    <div className="mt-3 space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(inputEvent) => {
          const file = inputEvent.target.files?.[0];
          if (file) pickFile(file);
          inputEvent.target.value = "";
        }}
      />

      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-[rgba(11,18,32,0.08)] bg-[#0b1220]">
          <img src={value} alt="Event cover" className="h-56 w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-3">
            <span className="truncate text-xs text-white/80">{value}</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
                className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25 disabled:opacity-60"
              >
                {uploading ? "Uploading..." : "Replace"}
              </button>
              <button
                type="button"
                onClick={() => onChange("")}
                className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-red-500/80"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[rgba(11,18,32,0.15)] bg-[#fafafa] px-6 py-10 text-center transition hover:border-[var(--pp-gold)] hover:bg-[#fff7f3] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 size={22} className="animate-spin text-[var(--pp-gold)]" />
              <span className="text-sm font-semibold text-[#0b1220]">Uploading...</span>
            </>
          ) : (
            <>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1ea] text-[#c2410c]">
                <ImagePlus size={20} />
              </div>
              <span className="text-sm font-semibold text-[#0b1220]">Click to upload image</span>
              <span className="text-xs text-[#6b7280]">PNG, JPG, or WebP · up to 8 MB</span>
            </>
          )}
        </button>
      )}

      {error && (
        <div className="rounded-lg border border-[rgba(220,38,38,0.18)] bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c]">
          {error}
        </div>
      )}
    </div>
  );
}
