import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  LineChart,
  QrCode,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../../context/AdminAuthContext";

export default function AdminLoginPage() {
  const { admin, signIn } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const nextPath = (location.state as { from?: string } | null)?.from ?? "/admin";

  return (
    <div className="ego-shell min-h-screen">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_minmax(420px,560px)]">
        <div className="relative hidden overflow-hidden bg-[#0b1220] p-10 text-white lg:flex lg:flex-col lg:p-14">
          {/* Background photo — drop a file at ticketing_fE/public/admin-bg.jpg
              and Vite will serve it at /admin-bg.jpg. Hidden gracefully if missing. */}
          <img
            src="/admin-bg.jpg"
            alt=""
            aria-hidden="true"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="absolute inset-0 h-full w-full select-none object-cover opacity-30"
          />
          {/* Dark overlay so the headline + cards stay legible no matter how
              bright the photo is. */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220]/95 via-[#0b1220]/75 to-[#0b1220]/55" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[rgba(245,179,3,0.3)] blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#1d4ed8]/20 blur-3xl" />

          <div className="relative">
            <div className="text-base font-bold">Ghana Cinema Train</div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
              Exhibitor Suite
            </div>
          </div>

          <div className="relative mt-auto">
            <span className="ego-badge bg-white/10 text-white/80">
              <ShieldCheck size={12} /> Admin access
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight">
              Run your shows like a modern box office.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
              Real-time sales, fast check-in, and a clean operations workspace built for ticketing teams.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                { icon: LineChart, label: "Live revenue", value: "Sales pulse" },
                { icon: CalendarDays, label: "Screening inventory", value: "Tier control" },
                { icon: Ticket, label: "Order activity", value: "Buyer tracking" },
                { icon: QrCode, label: "Gate scanner", value: "Fast check-in" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <Icon size={18} className="text-[#ff8a5b]" />
                    <div className="mt-3 text-sm font-bold text-white">{item.label}</div>
                    <div className="mt-0.5 text-xs text-white/60">{item.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-0">
          <form
            className="ego-surface w-full max-w-md p-7 sm:p-9"
            onSubmit={async (submitEvent) => {
              submitEvent.preventDefault();
              setIsSubmitting(true);
              setError(null);
              try {
                await signIn(credentials.email, credentials.password);
                navigate(nextPath, { replace: true });
              } catch (requestError) {
                setError(requestError instanceof Error ? requestError.message : "Login failed");
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            <span className="ego-badge ego-badge-brand">Sign in</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">Welcome back</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Use the seeded credentials to enter your exhibitor workspace.
            </p>

            <div className="mt-7 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-foreground">Email</span>
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(event) =>
                    setCredentials((current) => ({ ...current, email: event.target.value }))
                  }
                  className="ego-input"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-foreground">Password</span>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(event) =>
                    setCredentials((current) => ({ ...current, password: event.target.value }))
                  }
                  className="ego-input"
                  required
                />
              </label>
            </div>

            {error && (
              <div className="mt-5 flex items-start gap-2 rounded-xl border border-[rgba(220,38,38,0.18)] bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.14)] px-4 py-3 text-sm text-[#b91c1c]">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="ego-btn-primary mt-6 w-full !py-3"
            >
              {isSubmitting ? "Signing in..." : "Enter workspace"}
              {!isSubmitting && <ArrowRight size={16} />}
            </button>

            <p className="mt-6 text-center text-xs text-[#9aa3b2]">
              Protected area · only verified admins can access.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
