import {
  Bell,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Menu,
  QrCode,
  ReceiptText,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import type { AdminPermission } from "../../types/api";

const navItems: Array<{
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  permission?: AdminPermission;
  roles?: string[];
}> = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/events", label: "Events", icon: CalendarDays, permission: "events:manage" },
  { to: "/admin/orders", label: "Orders", icon: ReceiptText, permission: "orders:view" },
  {
    to: "/admin/scanner",
    label: "Check-in",
    icon: QrCode,
    permission: "tickets:scan",
    roles: ["super-admin", "organizer"],
  },
  { to: "/admin/users", label: "Users", icon: Users, permission: "users:view" },
  {
    to: "/admin/exhibitor-applications",
    label: "Exhibitor applications",
    icon: UserCheck,
    permission: "organizers:review",
  },
  { to: "/admin/team", label: "Team", icon: ShieldCheck, permission: "team:manage" },
];

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin": {
    title: "Dashboard",
    subtitle: "Live revenue, sales velocity, and recent activity.",
  },
  "/admin/events": {
    title: "Events",
    subtitle: "Create launches, tune ticket tiers, and manage inventory.",
  },
  "/admin/orders": {
    title: "Orders",
    subtitle: "Track payments, attendees, and check-in progress.",
  },
  "/admin/scanner": {
    title: "Check-in",
    subtitle: "Validate QR tickets at the gate from camera or manual entry.",
  },
  "/admin/users": {
    title: "Users",
    subtitle: "Customers who've signed up and their order activity.",
  },
  "/admin/team": {
    title: "Team",
    subtitle: "Invite admins and control what each team member can do.",
  },
  "/admin/exhibitor-applications": {
    title: "Exhibitor applications",
    subtitle: "Review, approve, or reject exhibitor sign-up requests.",
  },
};

function resolvePageTitle(pathname: string) {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.startsWith("/admin/events/")) {
    return {
      title: "Event details",
      subtitle: "Sales, inventory, and attendee activity for this event.",
    };
  }
  return pageTitles["/admin"];
}

function initials(name?: string) {
  if (!name) return "AD";
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AdminLayout() {
  const { admin, signOut } = useAdminAuth();
  const location = useLocation();
  const header = resolvePageTitle(location.pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNavItems = useMemo(() => {
    const effective = new Set<string>(admin?.effectivePermissions ?? []);
    const isSuperAdmin = admin?.role === "super-admin";
    return navItems.filter((item) => {
      if (item.roles && !item.roles.includes(admin?.role ?? "")) return false;
      if (!item.permission) return true;
      if (isSuperAdmin) return true;
      return effective.has(item.permission);
    });
  }, [admin?.effectivePermissions, admin?.role]);

  const sidebar = (
    <aside className="flex h-full w-[248px] shrink-0 flex-col border-r border-[rgba(11,18,32,0.06)] bg-white">
      <div className="px-6 py-6">
        <div className="text-[15px] font-bold text-[#0b1220]">Ghana Cinema Train</div>
        <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6b7280]">
          Exhibitor Suite
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              end={item.to === "/admin"}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#fff1ea] text-[#c2410c]"
                    : "text-[#5b6478] hover:bg-[#f3f4f6] hover:text-[#0b1220]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} strokeWidth={isActive ? 2.4 : 2} />
                  <span>{item.label}</span>
                  {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--pp-gold)]" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-[rgba(11,18,32,0.06)] p-3">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1220] text-xs font-bold text-white">
            {initials(admin?.name)}
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-sm font-semibold text-[#0b1220]">{admin?.name ?? "Admin"}</div>
            <div className="truncate text-xs text-[#6b7280]">{admin?.email}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#5b6478] transition hover:bg-[#f3f4f6] hover:text-[#0b1220]"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="ego-shell flex min-h-screen">
      <div className="hidden lg:block">{sidebar}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[rgba(11,18,32,0.06)] bg-white/85 backdrop-blur">
          <div className="flex items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="ego-btn-ghost lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <div className="min-w-0 flex-1">
              <h1 className="truncate text-xl font-bold text-[#0b1220] sm:text-2xl">{header.title}</h1>
              <p className="truncate text-sm text-[#6b7280]">{header.subtitle}</p>
            </div>

            <div className="hidden items-center gap-2 rounded-xl border border-[rgba(11,18,32,0.08)] bg-white px-3 py-2 text-sm text-[#6b7280] md:flex">
              <Search size={15} />
              <span className="hidden lg:inline">Search</span>
              <kbd className="ml-2 rounded-md border border-[rgba(11,18,32,0.08)] bg-[#f3f4f6] px-1.5 py-0.5 text-[10px] font-semibold text-[#6b7280]">
                ⌘K
              </kbd>
            </div>

            <button
              type="button"
              className="ego-btn-secondary !rounded-full !p-2.5"
              aria-label="Notifications"
            >
              <Bell size={16} />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#0b1220] text-xs font-bold text-white sm:flex">
              {initials(admin?.name)}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1440px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
