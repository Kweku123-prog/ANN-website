import {
  BarChart3,
  CalendarDays,
  ChevronRight,
  LogOut,
  QrCode,
  ReceiptText,
  Shield,
  Ticket,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

const navItems = [
  { to: "/admin", label: "Overview", icon: BarChart3, note: "Sales pulse" },
  { to: "/admin/events", label: "Events", icon: CalendarDays, note: "Inventory" },
  { to: "/admin/orders", label: "Orders", icon: ReceiptText, note: "Payments" },
  { to: "/admin/scanner", label: "Scanner", icon: QrCode, note: "Gate control" },
];

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin": {
    title: "Organizer Overview",
    subtitle: "Revenue, live events, and recent customer activity in one place.",
  },
  "/admin/events": {
    title: "Event Inventory",
    subtitle: "Create launches, tune ticket tiers, and keep every listing on-brand.",
  },
  "/admin/orders": {
    title: "Order Activity",
    subtitle: "Track paid orders, buyer details, and check-in progress across events.",
  },
  "/admin/scanner": {
    title: "Gate Scanner",
    subtitle: "Validate QR tickets quickly from camera scan or manual code entry.",
  },
};

export default function AdminLayout() {
  const { admin, signOut } = useAdminAuth();
  const location = useLocation();
  const header = pageTitles[location.pathname] ?? pageTitles["/admin"];

  return (
    <div className="admin-page min-h-screen text-slate-900">
      <div className="h-4 w-full bg-gradient-to-r from-[#f4a43b] via-[#ffbe55] to-[#f08932]" />

      <div className="mx-auto grid min-h-[calc(100vh-1rem)] max-w-[1600px] gap-6 px-4 py-4 lg:grid-cols-[310px_minmax(0,1fr)] lg:px-6 lg:py-6">
        <aside className="admin-card flex flex-col overflow-hidden">
          <div className="bg-[var(--pp-charcoal)] px-6 py-6 text-white">
            <div className="admin-chip bg-white/10 text-[var(--pp-gold-soft)]">
              <Ticket size={14} />
              Ticket PayNow Services
            </div>
            <h2 className="mt-4 text-3xl font-bold">Organizer Studio</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              A warmer, retail-style operations workspace inspired by eGotickets rather than a generic dark admin.
            </p>
          </div>

          <div className="flex-1 px-4 py-5">
            <div className="admin-soft mb-5 px-4 py-4">
              <div className="admin-chip bg-[var(--pp-gold)] text-[var(--pp-charcoal)]">
                <Shield size={14} />
                Live access
              </div>
              <div className="mt-4 text-sm font-semibold text-slate-500">Signed in as</div>
              <div className="mt-1 text-xl font-bold text-slate-900">{admin?.name}</div>
              <div className="text-sm text-slate-500">{admin?.email}</div>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    end={item.to === "/admin"}
                    to={item.to}
                    className={({ isActive }) =>
                      `group flex items-center justify-between rounded-[24px] px-4 py-4 transition ${
                        isActive
                          ? "bg-[var(--pp-charcoal)] text-white shadow-[0_16px_40px_rgba(15,18,23,0.18)]"
                          : "hover:bg-[#fff7e7]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                              isActive ? "bg-white/10 text-[var(--pp-gold-soft)]" : "bg-[#fff1d6] text-[#f08932]"
                            }`}
                          >
                            <Icon size={18} />
                          </div>
                          <div>
                            <div className={`text-sm font-bold ${isActive ? "text-white" : "text-slate-900"}`}>
                              {item.label}
                            </div>
                            <div className={`text-xs ${isActive ? "text-slate-300" : "text-slate-500"}`}>{item.note}</div>
                          </div>
                        </div>
                        <ChevronRight size={16} className={isActive ? "text-white/70" : "text-slate-400"} />
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-black/5 px-4 py-4">
            <button
              type="button"
              onClick={signOut}
              className="flex w-full items-center justify-center gap-2 rounded-[24px] bg-[#fff1d6] px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-[#ffe7b9]"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 space-y-6">
          <div className="admin-card overflow-hidden">
            <div className="h-3 bg-gradient-to-r from-[#f4a43b] via-[#ffbe55] to-[#f08932]" />
            <div className="grid gap-5 px-6 py-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">Admin panel</div>
                <h1 className="mt-4 text-5xl font-bold text-slate-900">{header.title}</h1>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">{header.subtitle}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Style", value: "Warm, rounded" },
                  { label: "Flow", value: "Fast operator tasks" },
                  { label: "Mode", value: "Live" },
                ].map((item) => (
                  <div key={item.label} className="admin-soft px-4 py-4 text-center">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{item.label}</div>
                    <div className="mt-2 text-sm font-bold text-slate-900">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
}
