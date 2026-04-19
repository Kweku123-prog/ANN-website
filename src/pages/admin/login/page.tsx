import { AlertCircle, ArrowRight, LockKeyhole, Sparkles, Ticket } from "lucide-react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../../context/AdminAuthContext";

export default function AdminLoginPage() {
  const { admin, signIn } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [credentials, setCredentials] = useState({
    email: "admin@ticketpaynowservices.com",
    password: "ChangeMe123!",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const nextPath = (location.state as { from?: string } | null)?.from ?? "/admin";

  return (
    <div className="admin-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 h-4 rounded-full bg-gradient-to-r from-[#f4a43b] via-[#ffbe55] to-[#f08932]" />

        <div className="grid overflow-hidden rounded-[40px] border border-black/5 bg-white/85 shadow-[0_28px_80px_rgba(15,18,23,0.1)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden border-b border-black/5 px-8 py-10 lg:border-b-0 lg:border-r lg:px-10 lg:py-12">
            <div className="absolute left-[-60px] top-[-40px] h-48 w-48 rounded-full bg-[#ffd07a]/40 blur-3xl" />
            <div className="absolute bottom-[-50px] right-[-30px] h-56 w-56 rounded-full bg-[#ffb084]/30 blur-3xl" />

            <div className="relative">
              <div className="admin-chip bg-[#fff1d6] text-[#c26c10]">
                <Ticket size={14} />
                Organizer suite
              </div>
              <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-[1.02] text-slate-900 lg:text-6xl">
                Admin tools styled closer to eGotickets than a default dashboard kit.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600">
                Warm surfaces, strong orange accents, quick event operations, and a front-of-house feel that fits ticketing
                teams better than a generic SaaS console.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Overview", value: "Sales pulse and active events" },
                  { label: "Inventory", value: "Ticket tiers and publishing" },
                  { label: "Orders", value: "Payments and attendee progress" },
                  { label: "Scanner", value: "QR validation at entry" },
                ].map((item) => (
                  <div key={item.label} className="admin-soft px-5 py-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{item.label}</div>
                    <div className="mt-3 text-lg font-bold text-slate-900">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[30px] bg-[var(--pp-charcoal)] px-6 py-6 text-white">
                <div className="admin-chip bg-white/10 text-[var(--pp-gold-soft)]">
                  <Sparkles size={14} />
                  Refined operator UX
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  The admin routes now use the same warm visual direction consistently across overview, events, orders, and
                  scanning.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center px-6 py-8 sm:px-8 lg:px-10">
            <form
              className="w-full rounded-[34px] border border-black/5 bg-[#fbf7ee] p-6 sm:p-8"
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
              <div className="admin-chip bg-white text-[#c26c10] shadow-sm">
                <LockKeyhole size={14} />
                Admin sign in
              </div>
              <h2 className="mt-5 text-4xl font-bold text-slate-900">Access the control room</h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Demo admin credentials are already filled using the seeded account in your backend.
              </p>

              <div className="mt-8 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
                  <input
                    type="email"
                    value={credentials.email}
                    onChange={(event) => setCredentials((current) => ({ ...current, email: event.target.value }))}
                    className="w-full rounded-[22px] border border-black/5 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
                  <input
                    type="password"
                    value={credentials.password}
                    onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))}
                    className="w-full rounded-[22px] border border-black/5 bg-white px-4 py-4 text-sm text-slate-900 outline-none focus:border-[#f4a43b]"
                  />
                </label>
              </div>

              {error && (
                <div className="mt-5 flex items-start gap-3 rounded-[24px] border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-600">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--pp-charcoal)] px-5 py-4 text-base font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing in..." : "Enter admin workspace"}
                {!isSubmitting && <ArrowRight size={18} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
