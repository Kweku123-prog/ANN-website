import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../../api/client";
import { AdinkraSymbol, type AdinkraName } from "../../components/common/GhanaMotifs";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import { loadGoogleIdentity, startAppleSignIn } from "../../utils/socialAuth";

type AuthMode = "login" | "register";

const TRUST_POINTS = [
  {
    symbol: "sankofa",
    title: "Tickets saved to your account",
    body: "Open your QR codes from any device — no email lookup needed.",
  },
  {
    symbol: "nkyinkyim",
    title: "One-tap re-purchase",
    body: "Your details are pre-filled the next time you check out.",
  },
  {
    symbol: "eban",
    title: "Secure by default",
    body: "Sessions auto-expire after inactivity to keep your account safe.",
  },
] satisfies Array<{ symbol: AdinkraName; title: string; body: string }>;

export default function CustomerLoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { customer, signIn, signInWithSocial, signUp } = useCustomerAuth();
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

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
  const googleClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim();
  const appleClientId = (import.meta.env.VITE_APPLE_CLIENT_ID as string | undefined)?.trim();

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

  const handleSocialLogin = useCallback(
    async (provider: "google" | "apple", idToken: string, name?: string) => {
      setError(null);
      setIsSubmitting(true);

      try {
        await signInWithSocial({ provider, idToken, name });
        navigate(redirectPath, { replace: true });
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : "Could not complete social sign in");
      } finally {
        setIsSubmitting(false);
      }
    },
    [navigate, redirectPath, signInWithSocial]
  );

  useEffect(() => {
    if (!googleClientId || !googleButtonRef.current) {
      return;
    }

    const target = googleButtonRef.current;
    let disposed = false;

    void loadGoogleIdentity()
      .then((googleId) => {
        if (disposed) return;
        target.innerHTML = "";
        googleId.initialize({
          client_id: googleClientId,
          ux_mode: "popup",
          callback: (response) => {
            if (response.credential) {
              void handleSocialLogin("google", response.credential);
            } else {
              setError("Google did not return a sign-in token");
            }
          },
        });
        googleId.renderButton(target, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: mode === "login" ? "signin_with" : "signup_with",
          shape: "rectangular",
          width: 360,
        });
      })
      .catch((requestError) => {
        if (!disposed) {
          setError(requestError instanceof Error ? requestError.message : "Could not load Google sign in");
        }
      });

    return () => {
      disposed = true;
      target.innerHTML = "";
    };
  }, [googleClientId, handleSocialLogin, mode]);

  const handleAppleLogin = async () => {
    setError(null);
    try {
      const response = await startAppleSignIn();
      await handleSocialLogin("apple", response.idToken, response.name);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not complete Apple sign in");
    }
  };

  return (
    <div className="min-h-screen bg-surface-muted">
      <Navbar />

      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-20 -z-0 mx-auto h-72 w-[90%] max-w-5xl rounded-[60px] bg-gradient-to-br from-[var(--pp-gold)]/15 via-[#ffd07a]/10 to-transparent blur-3xl" />

        <div className="section-frame relative">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            {/* Hero */}
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9a3412] dark:text-[#fdba74] shadow-sm">
                <AdinkraSymbol name="akoma" className="h-3.5 w-3.5" />
                Customer accounts
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[56px]">
                {mode === "login"
                  ? "Welcome back. Pick up where you left off."
                  : "Set up an account to keep every ticket in one place."}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                {mode === "login"
                  ? "Sign in to access your tickets, see upcoming screenings, and breeze through checkout."
                  : "It takes 30 seconds. After payment, your tickets land in your account so you can open them any time."}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-1">
                {TRUST_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-white/80 dark:bg-white/5 p-4 shadow-[0_8px_24px_-16px_rgba(11,18,32,0.16)] backdrop-blur"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1ea] text-[#c2410c] dark:bg-[rgba(245,158,11,0.14)]">
                      <AdinkraSymbol name={point.symbol} className="h-5 w-5" strokeWidth={4.5} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{point.title}</div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{point.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form card */}
            <div className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-24px_rgba(11,18,32,0.18)]">
                <div className="border-b border-line bg-surface-muted p-5">
                  <div className="flex gap-1 rounded-xl bg-surface p-1 shadow-sm ring-1 ring-black/5">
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
                            ? "bg-[#0b1220] text-white dark:bg-[var(--pp-gold)] dark:text-[#0b1220]"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {option === "login" ? "Sign in" : "Create account"}
                      </button>
                    ))}
                  </div>
                </div>

                <form className="space-y-4 p-6 sm:p-7" onSubmit={handleSubmit}>
                  <div className="space-y-3">
                    {googleClientId ? (
                      <div className="flex justify-center overflow-hidden" ref={googleButtonRef} />
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="flex w-full items-center justify-center rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-[#9aa3b2]"
                      >
                        Google sign-in not configured
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={!appleClientId || isSubmitting}
                      onClick={handleAppleLogin}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-[#0b1220] px-4 py-3 text-sm font-semibold text-white transition hover:bg-black dark:bg-[var(--pp-gold)] dark:text-[#0b1220] dark:hover:bg-[#e2a503] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="text-base leading-none"></span>
                      {appleClientId ? "Continue with Apple" : "Apple sign-in not configured"}
                    </button>

                    <div className="flex items-center gap-3 py-1">
                      <div className="h-px flex-1 bg-black/5" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9aa3b2]">
                        or
                      </span>
                      <div className="h-px flex-1 bg-black/5" />
                    </div>
                  </div>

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
                    <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-foreground">
                      <span>Password</span>
                      {mode === "login" && (
                        <span className="text-xs font-normal text-[#9aa3b2]">
                          {/* placeholder for future "Forgot?" link */}
                        </span>
                      )}
                    </label>
                    <div
                      className={`flex items-center gap-2 rounded-xl border bg-surface px-3 py-2.5 transition focus-within:border-[var(--pp-gold)] focus-within:ring-4 focus-within:ring-[rgba(245,179,3,0.18)] ${
                        error ? "border-[#dc2626]" : "border-line"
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
                        className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-[#9aa3b2]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        className="rounded-md p-1 text-muted-foreground transition hover:bg-surface-muted"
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
                    <div className="flex items-start gap-2.5 rounded-xl border border-[rgba(220,38,38,0.18)] bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.14)] px-3 py-2.5 text-sm text-[#b91c1c]">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span className="font-semibold">{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--pp-gold)] px-5 py-3 text-base font-bold text-foreground shadow-[0_8px_24px_-10px_rgba(245,179,3,0.55)] transition hover:bg-[#e2a503] active:bg-[#c79300] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitLabel}
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>

                  <p className="text-center text-xs text-muted-foreground">
                    {mode === "login" ? (
                      <>
                        New here?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setMode("register");
                            setError(null);
                          }}
                          className="font-semibold text-[#c2410c] dark:text-[#fbbf24] hover:underline"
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
                          className="font-semibold text-[#c2410c] dark:text-[#fbbf24] hover:underline"
                        >
                          Sign in
                        </button>
                      </>
                    )}
                  </p>
                </form>

                <div className="border-t border-line bg-surface-muted px-6 py-4 text-center text-[11px] text-[#9aa3b2]">
                  By {mode === "login" ? "signing in" : "creating an account"}, you agree to our{" "}
                  <a href="/terms-of-service" className="font-semibold text-muted-foreground hover:text-foreground">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="/privacy-policy" className="font-semibold text-muted-foreground hover:text-foreground">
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
      <span className="mb-1.5 block text-sm font-semibold text-foreground">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 transition focus-within:border-[var(--pp-gold)] focus-within:ring-4 focus-within:ring-[rgba(245,179,3,0.18)]">
        <Icon size={16} className="shrink-0 text-[#9aa3b2]" />
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-[#9aa3b2]"
        />
      </div>
    </label>
  );
}
