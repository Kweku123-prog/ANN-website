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
  Tags,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import ThemeToggle from "../common/ThemeToggle";
import type { AdminPermission } from "../../types/api";
import {
  AdinkraPattern,
  AdinkraSymbol,
  GhanaFlagMark,
  GhanaTopStrip,
  KenteStripe,
} from "../common/GhanaMotifs";

const navItems: Array<{
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  permission?: AdminPermission;
  roles?: string[];
}> = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/screenings", label: "Screenings", icon: CalendarDays, permission: "events:manage" },
  { to: "/admin/orders", label: "Orders", icon: ReceiptText, permission: "orders:view" },
  {
    to: "/admin/scanner",
    label: "Check-in",
    icon: QrCode,
    permission: "tickets:scan",
  },
  { to: "/admin/users", label: "Users", icon: Users, permission: "users:view" },
  { to: "/admin/catalog", label: "Venues & categories", icon: Tags, permission: "catalog:manage" },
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
  "/admin/screenings": {
    title: "Screenings",
    subtitle: "Create screenings, tune ticket tiers, and manage inventory.",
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
  "/admin/catalog": {
    title: "Venues & categories",
    subtitle: "Manage reusable screening locations and customer-facing categories.",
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
  if (pathname.startsWith("/admin/screenings/")) {
    return {
      title: "Screening details",
      subtitle: "Sales, inventory, and attendee activity for this screening.",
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
    <aside className="relative flex h-full w-[248px] shrink-0 flex-col overflow-hidden border-r border-line bg-surface">
      <KenteStripe className="absolute inset-x-0 top-0" heightClass="h-1.5" />
      <AdinkraSymbol
        name="adinkrahene"
        color="currentColor"
        className="pointer-events-none absolute -right-12 top-20 h-36 w-36 text-[var(--pp-gold)] opacity-[0.07]"
      />

      <div className="relative px-6 pb-6 pt-8">
        <div className="flex items-center gap-3">
          <GhanaFlagMark className="h-11 w-11 shrink-0 shadow-sm ring-1 ring-black/10 dark:ring-white/15" />
          <div className="min-w-0">
            <div className="truncate text-[15px] font-bold text-foreground">Ghana Cinema Train</div>
            <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c6a1b] dark:text-[var(--pp-gold-soft)]">
              Exhibitor Suite
            </div>
          </div>
        </div>
      </div>

      <nav className="relative flex-1 space-y-1 px-3">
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
                    ? "bg-[rgba(252,209,22,0.18)] text-[#7c5a00] dark:bg-[rgba(252,209,22,0.16)] dark:text-[var(--pp-gold-soft)]"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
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

      <div className="relative border-t border-line p-3">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pp-charcoal)] text-xs font-bold text-[var(--pp-gold-soft)] dark:bg-[var(--pp-gold)] dark:text-[var(--pp-charcoal)]">
            {initials(admin?.name)}
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-sm font-semibold text-foreground">{admin?.name ?? "Admin"}</div>
            <div className="truncate text-xs text-muted-foreground">{admin?.email}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="ego-shell relative flex min-h-screen overflow-hidden pt-1.5">
      <GhanaTopStrip fixed />
      <AdinkraPattern color="#9c6a1b" opacity={0.035} className="absolute inset-0" />

      <div className="relative z-10 hidden lg:block">{sidebar}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0">{sidebar}</div>
        </div>
      )}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="sticky top-1.5 z-30 border-b border-line bg-surface/88 backdrop-blur">
          <div className="flex items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="ego-btn-ghost lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <GhanaFlagMark className="h-9 w-9 shrink-0 shadow-sm ring-1 ring-black/10 dark:ring-white/15 lg:hidden" />

            <div className="min-w-0 flex-1">
              <h1 className="truncate text-xl font-bold text-foreground sm:text-2xl">{header.title}</h1>
              <p className="truncate text-sm text-muted-foreground">{header.subtitle}</p>
            </div>

            <div className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted-foreground md:flex">
              <Search size={15} />
              <span className="hidden lg:inline">Search</span>
              <kbd className="ml-2 rounded-md border border-line bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                ⌘K
              </kbd>
            </div>

            <ThemeToggle className="!h-10 !w-10" size={16} />

            <button
              type="button"
              className="ego-btn-secondary !rounded-full !p-2.5"
              aria-label="Notifications"
            >
              <Bell size={16} />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[var(--pp-charcoal)] text-xs font-bold text-[var(--pp-gold-soft)] dark:bg-[var(--pp-gold)] dark:text-[var(--pp-charcoal)] sm:flex">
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
