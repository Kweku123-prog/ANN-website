import {
  ArrowUpRight,
  CalendarDays,
  CircleCheck,
  MapPin,
  Ticket as TicketIcon,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { adminApi } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import type { DashboardSummary } from "../../../types/api";
import { formatCompactDate, formatCurrency } from "../../../utils/format";

const statusBadge: Record<string, string> = {
  paid: "ego-badge ego-badge-success",
  successful: "ego-badge ego-badge-success",
  pending: "ego-badge ego-badge-warning",
  failed: "ego-badge ego-badge-danger",
  refunded: "ego-badge ego-badge-neutral",
};

function badgeFor(status?: string) {
  if (!status) return "ego-badge ego-badge-neutral";
  return statusBadge[status.toLowerCase()] ?? "ego-badge ego-badge-neutral";
}

export default function AdminDashboardPage() {
  const { token } = useAdminAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    let active = true;
    const loadSummary = async () => {
      try {
        const response = await adminApi.dashboard(token);
        if (active) {
          setSummary(response);
          setError(null);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load dashboard");
        }
      }
    };

    void loadSummary();
    const intervalId = window.setInterval(() => void loadSummary(), 15000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [token]);

  if (!summary && !error) {
    return <LoadingState label="Loading dashboard..." />;
  }

  if (error) {
    return (
      <div className="ego-surface px-6 py-12 text-center text-sm font-semibold text-red-600">{error}</div>
    );
  }

  const stats = [
    {
      label: "Gross revenue",
      value: formatCurrency(summary?.stats.grossRevenue ?? 0),
      icon: Wallet,
      tint: "bg-[#fff1ea] text-[#c2410c]",
    },
    {
      label: "Tickets sold",
      value: String(summary?.stats.ticketsSold ?? 0),
      icon: TicketIcon,
      tint: "bg-[#eff6ff] text-[#1d4ed8]",
    },
    {
      label: "Checked in",
      value: String(summary?.stats.checkedIn ?? 0),
      icon: CircleCheck,
      tint: "bg-[#ecfdf5] text-[#047857]",
    },
    {
      label: "Live events",
      value: String(summary?.stats.publishedEvents ?? 0),
      icon: CalendarDays,
      tint: "bg-[#f5f3ff] text-[#6d28d9]",
    },
    {
      label: "Cities",
      value: String(summary?.stats.activeCities ?? 0),
      icon: MapPin,
      tint: "bg-[#fff7ed] text-[#9a3412]",
    },
  ];

  const headlineEvent = summary?.topEvents[0];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="ego-surface p-5">
              <div className="flex items-start justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.tint}`}>
                  <Icon size={18} />
                </div>
                <span className="ego-badge ego-badge-neutral">Live</span>
              </div>
              <div className="mt-5 text-2xl font-bold tracking-tight text-[#0b1220]">{stat.value}</div>
              <div className="mt-1 text-sm text-[#6b7280]">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {headlineEvent && (
        <div className="ego-surface overflow-hidden">
          <div className="grid gap-6 p-6 lg:grid-cols-[1.4fr_1fr] lg:p-8">
            <div>
              <span className="ego-badge ego-badge-brand">
                <TrendingUp size={12} /> Top performing
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0b1220]">
                {headlineEvent.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[#6b7280]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} /> {headlineEvent.city || "—"}
                </span>
                <span className={badgeFor(headlineEvent.status)}>{headlineEvent.status}</span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="ego-surface-muted p-4">
                  <div className="ego-eyebrow">Sold</div>
                  <div className="mt-2 text-xl font-bold text-[#0b1220]">{headlineEvent.sold}</div>
                </div>
                <div className="ego-surface-muted p-4">
                  <div className="ego-eyebrow">Revenue</div>
                  <div className="mt-2 text-xl font-bold text-[#0b1220]">
                    {formatCurrency(headlineEvent.revenue)}
                  </div>
                </div>
                <div className="ego-surface-muted p-4">
                  <div className="ego-eyebrow">Status</div>
                  <div className="mt-2 text-sm font-semibold capitalize text-[#0b1220]">
                    {headlineEvent.status}
                  </div>
                </div>
              </div>
            </div>

            <div className="ego-surface-muted relative overflow-hidden p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[rgba(245,179,3,0.12)] blur-2xl" />
              <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-[#ffb084]/20 blur-2xl" />
              <div className="relative">
                <div className="ego-eyebrow">Quick action</div>
                <h3 className="mt-3 text-xl font-bold text-[#0b1220]">
                  Promote this event to drive more sales today.
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5b6478]">
                  Boost reach, share the listing link, or duplicate to a sister city.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" className="ego-btn-primary">
                    Share listing <ArrowUpRight size={15} />
                  </button>
                  <button type="button" className="ego-btn-secondary">
                    Duplicate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="ego-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-[#0b1220]">Top events</h2>
              <p className="text-sm text-[#6b7280]">Sales leaders across your published catalogue</p>
            </div>
            <button type="button" className="ego-btn-ghost text-sm text-[var(--pp-gold)]">
              View all <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="ego-divide">
            {(summary?.topEvents ?? []).map((event, index) => (
              <div
                key={event.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#fafafa]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1ea] text-sm font-bold text-[#c2410c]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#0b1220]">{event.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-[#6b7280]">
                      <MapPin size={12} /> {event.city || "—"}
                      <span className={badgeFor(event.status)}>{event.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-[#0b1220]">{formatCurrency(event.revenue)}</div>
                  <div className="text-xs text-[#6b7280]">{event.sold} sold</div>
                </div>
              </div>
            ))}
            {(!summary || summary.topEvents.length === 0) && (
              <div className="px-6 py-10 text-center text-sm text-[#6b7280]">
                No event sales yet.
              </div>
            )}
          </div>
        </div>

        <div className="ego-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-[#0b1220]">Recent orders</h2>
              <p className="text-sm text-[#6b7280]">Latest buyer activity</p>
            </div>
          </div>
          <div className="ego-divide">
            {(summary?.recentOrders ?? []).slice(0, 6).map((order) => {
              const checkedIn = (order.tickets ?? []).filter((ticket) => ticket.status === "checked-in").length;
              const total = (order.tickets ?? []).length;
              return (
                <div key={order.reference} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#0b1220]">
                        {order.customer?.name || "Legacy customer"}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-[#6b7280]">
                        {order.event?.title || "Legacy order"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-[#0b1220]">{formatCurrency(order.total)}</div>
                      <div className="mt-0.5 text-[11px] uppercase tracking-wide text-[#9aa3b2]">
                        {order.reference}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className={badgeFor(order.paymentStatus)}>{order.paymentStatus}</span>
                    <span className="ego-badge ego-badge-neutral">
                      {checkedIn}/{total} checked in
                    </span>
                    <span className="ml-auto text-[11px] text-[#9aa3b2]">
                      {formatCompactDate(order.createdAt)}
                    </span>
                  </div>
                </div>
              );
            })}
            {(!summary || summary.recentOrders.length === 0) && (
              <div className="px-6 py-10 text-center text-sm text-[#6b7280]">No orders yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
