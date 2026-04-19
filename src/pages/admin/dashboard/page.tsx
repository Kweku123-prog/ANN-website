import { CalendarDays, MapPinned, QrCode, ReceiptText, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { adminApi } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import type { DashboardSummary } from "../../../types/api";
import { formatCompactDate, formatCurrency } from "../../../utils/format";

const iconMap = [Wallet, ReceiptText, QrCode, CalendarDays, MapPinned];

export default function AdminDashboardPage() {
  const { token } = useAdminAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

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
    return <LoadingState label="Loading organizer overview..." />;
  }

  if (error) {
    return (
      <div className="admin-card px-6 py-12 text-center text-sm font-semibold text-red-500">
        {error}
      </div>
    );
  }

  const stats = [
    { label: "Gross revenue", value: formatCurrency(summary?.stats.grossRevenue ?? 0), tone: "bg-[#fff1d6] text-[#c26c10]" },
    { label: "Tickets sold", value: String(summary?.stats.ticketsSold ?? 0), tone: "bg-[#fff4ea] text-[#d26a3a]" },
    { label: "Checked in", value: String(summary?.stats.checkedIn ?? 0), tone: "bg-[#edf8f4] text-[#0f8b63]" },
    { label: "Published events", value: String(summary?.stats.publishedEvents ?? 0), tone: "bg-[#f3f4fb] text-[#4656b8]" },
    { label: "Cities", value: String(summary?.stats.activeCities ?? 0), tone: "bg-[#f9f0ff] text-[#8b44c4]" },
  ];

  return (
    <div className="space-y-6">
      <div className="admin-card overflow-hidden">
        <div className="grid gap-6 px-6 py-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Live performance</div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">A retail-style snapshot of today’s ticket business.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              This view is designed to feel closer to eGotickets: brighter surfaces, easier scanning of information, and
              warmer accents around the key commercial metrics.
            </p>
          </div>

          <div className="admin-soft p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Now showing</div>
            <div className="mt-3 text-3xl font-bold text-slate-900">{summary?.topEvents[0]?.title || "No live event yet"}</div>
            <div className="mt-2 text-sm text-slate-500">
              {summary?.topEvents[0]?.city || "Add an event"} • {summary?.topEvents[0]?.status || "draft"}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] bg-white px-4 py-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Sold</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">{summary?.topEvents[0]?.sold ?? 0}</div>
              </div>
              <div className="rounded-[22px] bg-white px-4 py-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Revenue</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  {formatCurrency(summary?.topEvents[0]?.revenue ?? 0)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        {stats.map((stat, index) => {
          const Icon = iconMap[index];
          return (
            <div key={stat.label} className="admin-card p-5">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.tone}`}>
                <Icon size={18} />
              </div>
              <div className="mt-5 text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="mt-2 text-sm text-slate-500">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="admin-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Top events</div>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Sales leaders</h2>
            </div>
          </div>

          <div className="space-y-4">
            {(summary?.topEvents ?? []).map((event, index) => (
              <div key={event.id} className="admin-soft px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#f08932] shadow-sm">
                      <span className="text-sm font-bold">0{index + 1}</span>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-slate-900">{event.title}</div>
                      <div className="mt-1 text-sm text-slate-500">
                        {event.city} • {event.status}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-slate-900">{formatCurrency(event.revenue)}</div>
                    <div className="text-sm text-slate-500">{event.sold} sold</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Recent orders</div>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Latest activity</h2>

          <div className="mt-6 space-y-4">
            {(summary?.recentOrders ?? []).map((order) => (
              <div key={order.reference} className="admin-soft px-5 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{order.customer?.name || "Legacy customer"}</div>
                    <div className="mt-1 text-sm text-slate-500">{order.event?.title || "Legacy order"}</div>
                    <div className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      {(order.tickets ?? []).filter((ticket) => ticket.status === "checked-in").length}/
                      {(order.tickets ?? []).length} checked in
                    </div>
                    <div className="mt-2 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                      {order.paymentStatus}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-[#c26c10]">{formatCurrency(order.total)}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{order.reference}</div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-slate-500">{formatCompactDate(order.createdAt)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
