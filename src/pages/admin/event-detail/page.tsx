import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Printer,
  Receipt,
  TicketCheck,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adminApi } from "../../../api/client";
import IssueTicketsDialog from "../../../components/admin/IssueTicketsDialog";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import { useToast } from "../../../context/ToastContext";
import type { EventDashboard } from "../../../types/api";
import {
  formatCompactDate,
  formatCurrency,
  formatDateTime,
  formatEventDate,
} from "../../../utils/format";

const paymentBadge: Record<string, string> = {
  paid: "ego-badge ego-badge-success",
  successful: "ego-badge ego-badge-success",
  pending: "ego-badge ego-badge-warning",
  failed: "ego-badge ego-badge-danger",
  refunded: "ego-badge ego-badge-neutral",
};

function badgeFor(status?: string) {
  if (!status) return "ego-badge ego-badge-neutral";
  return paymentBadge[status.toLowerCase()] ?? "ego-badge ego-badge-neutral";
}

export default function AdminEventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { token } = useAdminAuth();
  const { showToast } = useToast();
  const [data, setData] = useState<EventDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isIssueOpen, setIsIssueOpen] = useState(false);

  const load = useCallback(async () => {
    if (!token || !id) return;
    try {
      const response = await adminApi.eventDashboard(token, id);
      setData(response);
      setError(null);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "Could not load event";
      setError(message);
      showToast(message, "error");
    }
  }, [id, showToast, token]);

  useEffect(() => {
    if (!token || !id) return;
    void load();
    const intervalId = window.setInterval(() => void load(), 15000);
    return () => window.clearInterval(intervalId);
  }, [id, load, token]);

  if (!data && !error) {
    return <LoadingState label="Loading event dashboard..." />;
  }

  if (error || !data) {
    return (
      <div className="space-y-4">
        <Link
          to="/admin/events"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#6b7280] hover:text-[#0b1220]"
        >
          <ArrowLeft size={14} /> Back to events
        </Link>
        <div className="ego-surface px-6 py-12 text-center text-sm font-semibold text-red-600">
          {error ?? "Event not found"}
        </div>
      </div>
    );
  }

  const { event, stats, tierStats, recentOrders, salesByDay } = data;
  const peakDay = salesByDay.reduce(
    (best, day) => (day.revenue > best.revenue ? day : best),
    { date: "", count: 0, revenue: 0 }
  );
  const maxBarRevenue = salesByDay.reduce((max, day) => Math.max(max, day.revenue), 0);

  const kpis = [
    {
      label: "Gross revenue",
      value: formatCurrency(stats.grossRevenue),
      icon: Wallet,
      tint: "bg-[#fff1ea] text-[#c2410c]",
    },
    {
      label: "Tickets sold",
      value: String(stats.totalSold),
      icon: TicketCheck,
      tint: "bg-[#eff6ff] text-[#1d4ed8]",
    },
    {
      label: "Tickets left",
      value: String(stats.available),
      icon: Users,
      tint: "bg-[#f5f3ff] text-[#6d28d9]",
    },
    {
      label: "Checked in",
      value: String(stats.checkedIn),
      icon: CheckCircle2,
      tint: "bg-[#ecfdf5] text-[#047857]",
    },
    {
      label: "Sell-through",
      value: `${stats.sellThrough}%`,
      icon: TrendingUp,
      tint: "bg-[#fffbeb] text-[#b45309]",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/admin/events"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#6b7280] hover:text-[#0b1220]"
        >
          <ArrowLeft size={14} /> Back to events
        </Link>
        <button type="button" onClick={() => setIsIssueOpen(true)} className="ego-btn-primary">
          <Printer size={15} /> Issue tickets
        </button>
      </div>

      <div className="ego-surface overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[280px_1fr]">
          <div className="relative h-48 overflow-hidden lg:h-full">
            <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/0" />
            {event.featured && (
              <span className="ego-badge ego-badge-brand absolute left-4 top-4">Featured</span>
            )}
          </div>
          <div className="p-6 lg:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ego-badge ego-badge-brand">{event.category}</span>
              <span className={badgeFor(event.status)}>{event.status}</span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0b1220] sm:text-3xl">
              {event.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#5b6478]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} /> {formatEventDate(event.date, event.time)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {event.venue}, {event.city}
              </span>
              {event.doorsOpen && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} /> Doors {event.doorsOpen}
                </span>
              )}
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-[#6b7280]">
                <span>Capacity utilization</span>
                <span className="font-semibold text-[#0b1220]">
                  {stats.totalSold} / {stats.capacity}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f3f4f6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--pp-gold)] to-[#ffb084]"
                  style={{ width: `${Math.min(stats.sellThrough, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="ego-surface p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.tint}`}>
                <Icon size={18} />
              </div>
              <div className="mt-5 text-2xl font-bold tracking-tight text-[#0b1220]">{kpi.value}</div>
              <div className="mt-1 text-sm text-[#6b7280]">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="ego-surface overflow-hidden">
          <div className="border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
            <h2 className="text-lg font-bold text-[#0b1220]">Tier breakdown</h2>
            <p className="text-sm text-[#6b7280]">Sales and revenue per ticket tier</p>
          </div>
          <div className="ego-divide">
            {tierStats.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-[#6b7280]">
                No ticket tiers configured.
              </div>
            ) : (
              tierStats.map((tier) => {
                const total = tier.quantity || tier.sold;
                const sellThrough = total > 0 ? Math.round((tier.sold / total) * 100) : 0;
                return (
                  <div key={tier.id || tier.name} className="px-6 py-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[#0b1220]">{tier.name}</div>
                        <div className="mt-0.5 text-xs text-[#6b7280]">
                          {formatCurrency(tier.price)} each · {tier.quantity} allocated
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-[#0b1220]">
                          {formatCurrency(tier.revenue)}
                        </div>
                        <div className="text-xs text-[#6b7280]">
                          {tier.sold} sold · {tier.available} left
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#f3f4f6]">
                      <div
                        className="h-full rounded-full bg-[var(--pp-gold)]"
                        style={{ width: `${Math.min(sellThrough, 100)}%` }}
                      />
                    </div>
                    <div className="mt-1 text-right text-[11px] text-[#9aa3b2]">{sellThrough}%</div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="ego-surface overflow-hidden">
          <div className="border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
            <h2 className="text-lg font-bold text-[#0b1220]">Order pulse</h2>
            <p className="text-sm text-[#6b7280]">Order outcomes for this event</p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-6">
            <Stat label="Total orders" value={stats.totalOrders} />
            <Stat label="Paid" value={stats.paidOrders} accent="text-[#047857]" />
            <Stat label="Pending" value={stats.pendingOrders} accent="text-[#b45309]" />
            <Stat label="Capacity" value={stats.capacity} />
          </div>
          {salesByDay.length > 0 && (
            <div className="border-t border-[rgba(11,18,32,0.06)] px-6 pb-6 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0b1220]">Sales by day</h3>
                {peakDay.date && (
                  <span className="text-xs text-[#6b7280]">
                    Peak {formatCompactDate(peakDay.date)}
                  </span>
                )}
              </div>
              <div className="flex h-24 items-end gap-1.5">
                {salesByDay.map((day) => {
                  const heightPct = maxBarRevenue > 0 ? (day.revenue / maxBarRevenue) * 100 : 0;
                  return (
                    <div
                      key={day.date}
                      className="group relative flex-1"
                      title={`${formatCompactDate(day.date)} · ${formatCurrency(day.revenue)}`}
                    >
                      <div
                        className="ml-auto mr-auto w-full rounded-t-md bg-[var(--pp-gold)] opacity-80 transition group-hover:opacity-100"
                        style={{ height: `${Math.max(heightPct, 4)}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="ego-surface overflow-hidden">
        <div className="border-b border-[rgba(11,18,32,0.06)] px-6 py-5">
          <h2 className="text-lg font-bold text-[#0b1220]">Recent orders</h2>
          <p className="text-sm text-[#6b7280]">Latest buyer activity for this event</p>
        </div>
        {recentOrders.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#6b7280]">
              <Receipt size={18} />
            </div>
            <p className="text-sm text-[#6b7280]">No orders for this event yet.</p>
          </div>
        ) : (
          <div className="ego-divide">
            {recentOrders.map((order) => {
              const tickets = order.tickets ?? [];
              const checkedIn = tickets.filter((ticket) => ticket.status === "checked-in").length;
              return (
                <div
                  key={order.reference}
                  className="grid gap-3 px-6 py-4 transition hover:bg-[#fafafa] lg:grid-cols-[1.4fr_1fr_0.7fr_0.9fr] lg:items-center"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#0b1220]">
                      {order.customer?.name || "Legacy customer"}
                    </div>
                    <div className="truncate text-xs text-[#6b7280]">
                      {order.customer?.email || "—"}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="ego-badge ego-badge-brand">{order.reference}</span>
                      <span className={badgeFor(order.paymentStatus)}>{order.paymentStatus}</span>
                    </div>
                  </div>
                  <div className="text-sm text-[#5b6478]">
                    {tickets.length} ticket{tickets.length === 1 ? "" : "s"}
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="ego-badge ego-badge-success">{checkedIn} in</span>
                      <span className="ego-badge ego-badge-neutral">
                        {tickets.length - checkedIn} pending
                      </span>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#0b1220]">{formatCurrency(order.total)}</div>
                  <div className="text-xs text-[#6b7280]">{formatDateTime(order.createdAt)}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <IssueTicketsDialog
        event={event}
        isOpen={isIssueOpen}
        onClose={() => setIsIssueOpen(false)}
        onIssued={() => {
          void load();
        }}
      />
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: string }) {
  return (
    <div className="rounded-xl border border-[rgba(11,18,32,0.06)] bg-[#fafafa] p-4">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">{label}</div>
      <div className={`mt-1 text-xl font-bold tracking-tight ${accent ?? "text-[#0b1220]"}`}>
        {value}
      </div>
    </div>
  );
}
