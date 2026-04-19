import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../../api/client";
import LoadingState from "../../../components/common/LoadingState";
import { useAdminAuth } from "../../../context/AdminAuthContext";
import type { Order } from "../../../types/api";
import { formatCompactDate, formatCurrency, formatDateTime } from "../../../utils/format";

export default function AdminOrdersPage() {
  const { token } = useAdminAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | "checked-in" | "valid">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;

    const loadOrders = async (withLoading = false) => {
      if (withLoading) {
        setIsLoading(true);
      }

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
        if (active) {
          setIsLoading(false);
        }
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
    if (filter === "all") {
      return orders;
    }

    return orders.filter((order) => (order.tickets ?? []).some((ticket) => ticket.status === filter));
  }, [filter, orders]);

  if (isLoading) {
    return <LoadingState label="Loading orders..." />;
  }

  return (
    <div className="space-y-6">
      <div className="admin-card overflow-hidden px-6 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Order monitor</div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">Payments and attendees in a storefront-style ledger.</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-[#fff4ea] p-2">
            {["all", "valid", "checked-in"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item as "all" | "checked-in" | "valid")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === item ? "bg-[var(--pp-charcoal)] text-white" : "text-slate-600 hover:bg-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && <div className="admin-card px-6 py-4 text-sm font-semibold text-red-500">{error}</div>}

      <div className="admin-card overflow-hidden">
        <div className="hidden grid-cols-[1.2fr_1fr_0.7fr_0.8fr_0.8fr] gap-4 border-b border-black/5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 lg:grid">
          <div>Customer</div>
          <div>Event</div>
          <div>Total</div>
          <div>Tickets</div>
          <div>Created</div>
        </div>

        <div className="divide-y divide-black/5">
          {filteredOrders.map((order) => {
            const checkedIn = (order.tickets ?? []).filter((ticket) => ticket.status === "checked-in").length;
            const lastCheckIn = [...(order.tickets ?? [])]
              .map((ticket) => ticket.checkedInAt)
              .filter((value): value is string => Boolean(value))
              .sort()
              .at(-1);
            return (
              <div key={order.reference} className="grid gap-4 px-6 py-5 lg:grid-cols-[1.2fr_1fr_0.7fr_0.8fr_0.8fr] lg:items-center">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{order.customer?.name || "Legacy customer"}</div>
                  <div className="mt-1 text-sm text-slate-500">{order.customer?.email || "No email"}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <div className="inline-flex rounded-full bg-[#fff1d6] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#c26c10]">
                      {order.reference}
                    </div>
                    <div className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                      {order.paymentStatus}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{order.event?.title || "Legacy order"}</div>
                  <div className="mt-1 text-sm text-slate-500">{order.event?.city || "Unknown city"}</div>
                </div>
                <div className="text-sm font-semibold text-slate-900">{formatCurrency(order.total)}</div>
                <div className="text-sm text-slate-600">
                  {(order.tickets ?? []).length} total
                  <div className="mt-2 flex flex-wrap gap-2">
                    <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      {checkedIn} checked in
                    </div>
                    <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                      {(order.tickets ?? []).length - checkedIn} pending
                    </div>
                  </div>
                  {lastCheckIn && <div className="mt-2 text-xs text-slate-500">Last verified {formatDateTime(lastCheckIn)}</div>}
                </div>
                <div className="text-sm text-slate-500">{formatCompactDate(order.createdAt)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
