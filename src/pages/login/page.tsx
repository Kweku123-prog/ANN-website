import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Eye,
  EyeOff,
  Mail,
  Phone,
  ShieldCheck,
  Ticket,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../../api/client";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

type AuthMode = "login" | "register";

const TRUST_POINTS = [
  {
    icon: Ticket,
    title: "Tickets saved to your account",
    body: "Open your QR codes from any device — no email lookup needed.",
  },
  {
    icon: CalendarDays,
    title: "One-tap re-purchase",
    body: "Your details are pre-filled the next time you check out.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    body: "Sessions auto-expire after inactivity to keep your account safe.",
  },
];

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
  const [showPassword, setShowPassword] = useState(false);

  const redirectPath = searchParams.get("redirect") || "/tickets";

  useEffect(() => {
    if (customer) {
      navigate(redirectPath, { replace: true });
    }
  }, [customer, navigate, redirectPath]);

  const submitLabel = useMemo(() => {
    if (isSubmitting) return mode === "login" ? "Signing in..." : "Creating account...";
    return mode === "login" ? "Sign in" : "Create account";
  }, [isSubmitting, mode]);

  const handleSubmit = async (submitEvent: React.FormEvent<HTMLFormElement>) => {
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
      if (mode === "login" && requestError instanceof ApiError && requestError.status === 409) {
        setMode("register");
      }
      setError(
        requestError instanceof Error ? requestError.message : "Could not complete sign in"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf6]">
      <Navbar />

      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-20 -z-0 mx-auto h-72 w-[90%] max-w-5xl rounded-[60px] bg-gradient-to-br from-[var(--pp-gold)]/15 via-[#ffd07a]/10 to-transparent blur-3xl" />

        <div className="section-frame relative">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            {/* Hero */}
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9a3412] shadow-sm">
                <Ticket size={12} />
                Customer accounts
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-[#0b1220] sm:text-5xl lg:text-[56px]">
                {mode === "login"
                  ? "Welcome back. Pick up where you left off."
                  : "Set up an account to keep every ticket in one place."}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-[#5b6478]">
                {mode === "login"
                  ? "Sign in to access your tickets, see upcoming events, and breeze through checkout."
                  : "It takes 30 seconds. After payment, your tickets land in your account so you can open them any time."}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-1">
                {TRUST_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white/80 p-4 shadow-[0_8px_24px_-16px_rgba(11,18,32,0.16)] backdrop-blur"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1ea] text-[#c2410c]">
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#0b1220]">{point.title}</div>
                        <p className="mt-0.5 text-xs text-[#6b7280]">{point.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form card */}
            <div className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_24px_60px_-24px_rgba(11,18,32,0.18)]">
                <div className="border-b border-black/5 bg-[#fafafa] p-5">
                  <div className="flex gap-1 rounded-xl bg-white p-1 shadow-sm ring-1 ring-black/5">
                    {(["login", "register"] as AuthMode[]).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setMode(option);
                          setError(null);
                        }}
                        className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold capitalize transition ${
                          mode === option
                            ? "bg-[#0b1220] text-white"
                            : "text-[#5b6478] hover:text-[#0b1220]"
                        }`}
                      >
                        {option === "login" ? "Sign in" : "Create account"}
                      </button>
                    ))}
                  </div>
                </div>

                <form className="space-y-4 p-6 sm:p-7" onSubmit={handleSubmit}>
                  {mode === "register" && (
                    <>
                      <Field
                        label="Full name"
                        icon={UserRound}
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(value) => setForm((current) => ({ ...current, name: value }))}
                        required
                      />
                      <Field
                        label="Phone number"
                        icon={Phone}
                        type="tel"
                        autoComplete="tel"
                        placeholder="0244 000 000"
                        value={form.phone}
                        onChange={(value) => setForm((current) => ({ ...current, phone: value }))}
                        required
                      />
                    </>
                  )}

                  <Field
                    label="Email address"
                    icon={Mail}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(value) => setForm((current) => ({ ...current, email: value }))}
                    required
                  />

                  <div>
                    <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-[#0b1220]">
                      <span>Password</span>
                      {mode === "login" && (
                        <span className="text-xs font-normal text-[#9aa3b2]">
                          {/* placeholder for future "Forgot?" link */}
                        </span>
                      )}
                    </label>
                    <div
                      className={`flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 transition focus-within:border-[var(--pp-gold)] focus-within:ring-4 focus-within:ring-[rgba(245,179,3,0.18)] ${
                        error ? "border-[#dc2626]" : "border-[rgba(11,18,32,0.1)]"
                      }`}
                    >
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={mode === "register" ? 8 : undefined}
                        autoComplete={mode === "login" ? "current-password" : "new-password"}
                        placeholder={mode === "register" ? "At least 8 characters" : "••••••••"}
                        value={form.password}
                        onChange={(event) =>
                          setForm((current) => ({ ...current, password: event.target.value }))
                        }
                        className="flex-1 bg-transparent text-sm text-[#0b1220] outline-none placeholder:text-[#9aa3b2]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        className="rounded-md p-1 text-[#6b7280] transition hover:bg-[#f3f4f6]"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    {mode === "register" && (
                      <p className="mt-1 text-[11px] text-[#9aa3b2]">
                        Use 8+ characters with a mix of letters and numbers.
                      </p>
                    )}
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-[rgba(220,38,38,0.18)] bg-[#fef2f2] px-3 py-2.5 text-sm text-[#b91c1c]">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span className="font-semibold">{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--pp-gold)] px-5 py-3 text-base font-bold text-[#0b1220] shadow-[0_8px_24px_-10px_rgba(245,179,3,0.55)] transition hover:bg-[#e2a503] active:bg-[#c79300] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitLabel}
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>

                  <p className="text-center text-xs text-[#6b7280]">
                    {mode === "login" ? (
                      <>
                        New here?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setMode("register");
                            setError(null);
                          }}
                          className="font-semibold text-[#c2410c] hover:underline"
                        >
                          Create an account
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setMode("login");
                            setError(null);
                          }}
                          className="font-semibold text-[#c2410c] hover:underline"
                        >
                          Sign in
                        </button>
                      </>
                    )}
                  </p>
                </form>

                <div className="border-t border-black/5 bg-[#fafafa] px-6 py-4 text-center text-[11px] text-[#9aa3b2]">
                  By {mode === "login" ? "signing in" : "creating an account"}, you agree to our{" "}
                  <a href="/terms-of-service" className="font-semibold text-[#5b6478] hover:text-[#0b1220]">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="/privacy-policy" className="font-semibold text-[#5b6478] hover:text-[#0b1220]">
                    Privacy Policy
                  </a>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  type,
  value,
  onChange,
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  icon: typeof UserRound;
  type: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#0b1220]">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-[rgba(11,18,32,0.1)] bg-white px-3 py-2.5 transition focus-within:border-[var(--pp-gold)] focus-within:ring-4 focus-within:ring-[rgba(245,179,3,0.18)]">
        <Icon size={16} className="shrink-0 text-[#9aa3b2]" />
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="flex-1 bg-transparent text-sm text-[#0b1220] outline-none placeholder:text-[#9aa3b2]"
        />
      </div>
    </label>
  );
}
