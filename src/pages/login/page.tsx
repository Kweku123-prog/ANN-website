import { AlertCircle, LockKeyhole, Ticket, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../../api/client";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

type AuthMode = "login" | "register";

export default function CustomerLoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { customer, signIn, signUp } = useCustomerAuth();

  const [mode, setMode] = useState<AuthMode>("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectPath = searchParams.get("redirect") || "/tickets";

  useEffect(() => {
    if (customer) {
      navigate(redirectPath, { replace: true });
    }
  }, [customer, navigate, redirectPath]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pb-24 pt-36">
        <div className="section-frame">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="surface-card p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--pp-charcoal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--pp-gold-soft)]">
                <Ticket size={14} />
                Ticket account required
              </div>
              <h1 className="text-5xl font-bold text-slate-900">Sign in once, then keep every ticket saved to your account.</h1>
              <p className="mt-5 text-sm leading-8 text-slate-500">
                You now need a customer account before checkout. After payment, your tickets stay attached to that account so
                you can come back later and open them from My Tickets.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-600">
                {[
                  "Checkout is linked to your saved email automatically.",
                  "Your ticket history is available from the My Tickets page.",
                  "Sessions expire after inactivity for security.",
                ].map((item) => (
                  <div key={item} className="rounded-[22px] border border-black/5 bg-slate-50 px-4 py-4">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-6 sm:p-8">
              <div className="flex gap-2 rounded-full bg-slate-100 p-1">
                {(["login", "register"] as AuthMode[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setMode(option);
                      setError(null);
                    }}
                    className={`flex-1 rounded-full px-4 py-3 text-sm font-semibold capitalize transition ${
                      mode === option ? "bg-[var(--pp-charcoal)] text-white" : "text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <form
                className="mt-8 space-y-5"
                onSubmit={async (submitEvent) => {
                  submitEvent.preventDefault();
                  setError(null);
                  setIsSubmitting(true);

                  try {
                    if (mode === "login") {
                      await signIn(form.email, form.password);
                    } else {
                      await signUp(form);
                    }

                    navigate(redirectPath, { replace: true });
                  } catch (requestError) {
                    if (
                      mode === "login" &&
                      requestError instanceof ApiError &&
                      requestError.status === 409
                    ) {
                      setMode("register");
                    }

                    setError(requestError instanceof Error ? requestError.message : "Could not complete sign in");
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                {mode === "register" && (
                  <>
                    <label>
                      <span className="mb-2 block text-sm font-semibold text-slate-700">Full name</span>
                      <div className="flex items-center gap-3 rounded-[24px] border border-black/5 bg-slate-50 px-4 py-4">
                        <UserRound size={18} className="text-slate-400" />
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                          className="w-full bg-transparent text-sm text-slate-700 outline-none"
                        />
                      </div>
                    </label>

                    <label>
                      <span className="mb-2 block text-sm font-semibold text-slate-700">Phone number</span>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                        className="w-full rounded-[24px] border border-black/5 bg-slate-50 px-4 py-4 text-sm text-slate-700 outline-none focus:border-[var(--pp-gold)]"
                      />
                    </label>
                  </>
                )}

                <label>
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Email address</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    className="w-full rounded-[24px] border border-black/5 bg-slate-50 px-4 py-4 text-sm text-slate-700 outline-none focus:border-[var(--pp-gold)]"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
                  <div className="flex items-center gap-3 rounded-[24px] border border-black/5 bg-slate-50 px-4 py-4">
                    <LockKeyhole size={18} className="text-slate-400" />
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={form.password}
                      onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    />
                  </div>
                </label>

                {error && (
                  <div className="flex items-start gap-3 rounded-[24px] border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-600">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-[var(--pp-gold)] px-5 py-4 text-base font-semibold text-[var(--pp-charcoal)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Please wait..." : mode === "login" ? "Sign in to continue" : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-sm text-slate-500">
                Admin access is separate. Use{" "}
                <Link to="/admin/login" className="font-semibold text-slate-900">
                  the admin login
                </Link>{" "}
                for organizers and scanners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
