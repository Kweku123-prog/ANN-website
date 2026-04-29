import { Receipt, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import type { Order } from "../../../types/api";
import { formatCompactDate, formatCurrency, formatDateTime } from "../../../utils/format";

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

function initials(name?: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AdminOrdersPage() {
  const { token } = useAdminAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | "checked-in" | "valid">("all");
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;

    const loadOrders = async (withLoading = false) => {
      if (withLoading) setIsLoading(true);
      try {
        const { orders: data } = await adminApi.listOrders(token);
        if (active) {
          setOrders(data);
          setError(null);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load orders");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void loadOrders(true);
    const intervalId = window.setInterval(() => void loadOrders(false), 15000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [token]);

  const filteredOrders = useMemo(() => {
    const term = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (filter !== "all") {
        const matches = (order.tickets ?? []).some((ticket) => ticket.status === filter);
        if (!matches) return false;
      }
      if (!term) return true;
      const haystack = [
        order.customer?.name,
        order.customer?.email,
        order.event?.title,
        order.reference,
        order.event?.city,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [filter, orders, query]);

  const totals = useMemo(() => {
    const grossRevenue = orders.reduce((sum, order) => sum + (order.total ?? 0), 0);
    const paidCount = orders.filter((order) => /paid|success/i.test(order.paymentStatus)).length;
    const checkedIn = orders.reduce(
      (sum, order) => sum + (order.tickets ?? []).filter((ticket) => ticket.status === "checked-in").length,
      0
    );
    return { grossRevenue, paidCount, checkedIn, total: orders.length };
  }, [orders]);

  if (isLoading) return <LoadingState label="Loading orders..." />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total orders", value: String(totals.total) },
          { label: "Paid", value: String(totals.paidCount) },
          { label: "Checked in", value: String(totals.checkedIn) },
          { label: "Gross", value: formatCurrency(totals.grossRevenue) },
        ].map((metric) => (
          <div key={metric.label} className="ego-surface p-5">
            <div className="ego-eyebrow">{metric.label}</div>
            <div className="mt-2 text-2xl font-bold tracking-tight text-[#0b1220]">{metric.value}</div>
          </div>
        ))}
      </div>

      <div className="ego-surface flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aa3b2]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reference, customer, or event"
            className="ego-input pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1 rounded-xl bg-[#f3f4f6] p-1">
          {(["all", "valid", "checked-in"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                filter === value
                  ? "bg-white text-[#0b1220] shadow-sm"
                  : "text-[#5b6478] hover:text-[#0b1220]"
              }`}
            >
              {value === "all" ? "All" : value.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="ego-surface border-l-4 border-l-red-500 px-5 py-4 text-sm font-semibold text-red-600">
          {error}
        </div>
      )}

      <div className="ego-surface overflow-hidden">
        <div className="hidden grid-cols-[1.4fr_1.1fr_0.7fr_1fr_0.7fr] gap-4 border-b border-[rgba(11,18,32,0.06)] bg-[#fafafa] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6b7280] lg:grid">
          <div>Customer</div>
          <div>Event</div>
          <div>Total</div>
          <div>Tickets</div>
          <div>Created</div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f4f6] text-[#6b7280]">
              <Receipt size={20} />
            </div>
            <h3 className="text-lg font-bold text-[#0b1220]">No orders found</h3>
            <p className="mx-auto mt-1 max-w-sm text-sm text-[#6b7280]">
              Try clearing your filters or search term.
            </p>
          </div>
        ) : (
          <div className="ego-divide">
            {filteredOrders.map((order) => {
              const tickets = order.tickets ?? [];
              const checkedIn = tickets.filter((ticket) => ticket.status === "checked-in").length;
              const lastCheckIn = [...tickets]
                .map((ticket) => ticket.checkedInAt)
                .filter((value): value is string => Boolean(value))
                .sort()
                .at(-1);
              return (
                <div
                  key={order.reference}
                  className="grid gap-4 px-6 py-4 transition hover:bg-[#fafafa] lg:grid-cols-[1.4fr_1.1fr_0.7fr_1fr_0.7fr] lg:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff1ea] text-xs font-bold text-[#c2410c]">
                      {initials(order.customer?.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#0b1220]">
                        {order.customer?.name || "Legacy customer"}
                      </div>
                      <div className="truncate text-xs text-[#6b7280]">{order.customer?.email || "—"}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="ego-badge ego-badge-brand">{order.reference}</span>
                        <span className={badgeFor(order.paymentStatus)}>{order.paymentStatus}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-[#0b1220]">
                      {order.event?.title || "Legacy order"}
                    </div>
                    <div className="text-xs text-[#6b7280]">{order.event?.city || "Unknown city"}</div>
                  </div>

                  <div className="text-sm font-bold text-[#0b1220]">{formatCurrency(order.total)}</div>

                  <div>
                    <div className="text-sm text-[#0b1220]">
                      <span className="font-semibold">{tickets.length}</span>{" "}
                      <span className="text-[#6b7280]">total</span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="ego-badge ego-badge-success">{checkedIn} in</span>
                      <span className="ego-badge ego-badge-warning">{tickets.length - checkedIn} pending</span>
                    </div>
                    {lastCheckIn && (
                      <div className="mt-1 text-[11px] text-[#9aa3b2]">
                        Last verified {formatDateTime(lastCheckIn)}
                      </div>
                    )}
                  </div>

                  <div className="text-sm text-[#6b7280]">{formatCompactDate(order.createdAt)}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
