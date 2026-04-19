import { AlertCircle, CreditCard, Landmark, Smartphone, Ticket } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { customerApi, publicApi } from "../../api/client";
import LoadingState from "../../components/common/LoadingState";
import Footer from "../../components/feature/Footer";
import Navbar from "../../components/feature/Navbar";
import { useCustomerAuth } from "../../context/CustomerAuthContext";
import type { EventItem, MobileMoneyNetwork, PaymentMethod } from "../../types/api";
import { formatCurrency, formatEventDate } from "../../utils/format";

const paymentOptions: Array<{
  value: PaymentMethod;
  label: string;
  description: string;
  icon: typeof Smartphone;
}> = [
  {
    value: "mobile-money",
    label: "Mobile money",
    description: "Fastest for local checkout",
    icon: Smartphone,
  },
  {
    value: "card",
    label: "Card",
    description: "Visa, Mastercard, and debit",
    icon: CreditCard,
  },
  {
    value: "bank-transfer",
    label: "Bank transfer",
    description: "Manual bank confirmation",
    icon: Landmark,
  },
];

const mobileMoneyNetworks: Array<{ value: MobileMoneyNetwork; label: string }> = [
  { value: "mtn", label: "MTN" },
  { value: "vodafone", label: "Telecel / Vodafone" },
  { value: "airteltigo", label: "AirtelTigo" },
];

export default function CheckoutPage() {
  const { id = "" } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { customer: account, token } = useCustomerAuth();

  const [event, setEvent] = useState<EventItem | null>(null);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "" });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mobile-money");
  const [mobileNetwork, setMobileNetwork] = useState<MobileMoneyNetwork>("mtn");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tierId = searchParams.get("tier") ?? "";
  const quantity = Math.max(1, Number(searchParams.get("qty") ?? "1"));

  useEffect(() => {
    setIsLoading(true);
    void publicApi
      .getEvent(id)
      .then(({ event: data }) => setEvent(data))
      .catch((requestError) =>
        setError(requestError instanceof Error ? requestError.message : "Could not load checkout")
      )
      .finally(() => setIsLoading(false));
  }, [id]);

  useEffect(() => {
    if (!account) {
      return;
    }

    setCustomer({
      name: account.name,
      email: account.email,
      phone: account.phone,
    });
  }, [account]);

  const selectedTier = useMemo(
    () => event?.ticketTiers.find((tier) => tier.id === tierId) ?? event?.ticketTiers[0] ?? null,
    [event, tierId]
  );

  const subtotal = (selectedTier?.price ?? 0) * quantity;
  const fee = Number((subtotal * 0.035).toFixed(2));
  const total = subtotal + fee;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-36">
        <div className="section-frame">
          <LoadingState label="Preparing checkout..." />
        </div>
      </div>
    );
  }

  if (!event || !selectedTier) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="section-frame pt-36">
          <div className="surface-card px-6 py-12 text-center text-sm font-semibold text-red-500">
            {error ?? "Ticket selection is incomplete"}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pb-24 pt-36">
        <div className="section-frame">
            <div className="mb-8 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Checkout</div>
            <h1 className="mt-2 text-5xl font-bold text-slate-900">Complete payment and generate the QR ticket instantly.</h1>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              Your purchase is tied to your signed-in account so the ticket stays saved in My Tickets after payment.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
            <form
              className="surface-card p-6 sm:p-8"
              onSubmit={async (submitEvent) => {
                submitEvent.preventDefault();
                setIsSubmitting(true);
                setError(null);

                try {
                  if (!token) {
                    throw new Error("Your session expired. Please sign in again.");
                  }

                  const response = await customerApi.checkout(token, {
                    eventId: event.id,
                    customer,
                    items: [{ ticketTierId: selectedTier.id, quantity }],
                    paymentMethod,
                    mobileNetwork: paymentMethod === "mobile-money" ? mobileNetwork : undefined,
                  });

                  navigate(`/orders/confirmation/${response.order.reference}`);
                } catch (requestError) {
                  setError(requestError instanceof Error ? requestError.message : "Payment could not be completed");
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              <div className="mb-6 rounded-[24px] border border-black/5 bg-slate-50 px-5 py-4 text-sm text-slate-600">
                Signed in as <span className="font-semibold text-slate-900">{account?.email}</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {[
                  { label: "Full name", key: "name", type: "text" },
                  { label: "Email address", key: "email", type: "email" },
                  { label: "Phone number", key: "phone", type: "tel" },
                ].map((field) => (
                  <label key={field.key} className={field.key === "phone" ? "md:col-span-2" : ""}>
                    <span className="mb-2 block text-sm font-semibold text-slate-700">{field.label}</span>
                    <input
                      type={field.type}
                      required
                      value={customer[field.key as keyof typeof customer]}
                      readOnly={field.key === "email"}
                      onChange={(inputEvent) =>
                        setCustomer((current) => ({
                          ...current,
                          [field.key]: inputEvent.target.value,
                        }))
                      }
                      className={`w-full rounded-[24px] border border-black/5 px-4 py-4 text-sm text-slate-700 outline-none ${
                        field.key === "email"
                          ? "bg-slate-100 text-slate-500"
                          : "bg-slate-50 focus:border-[var(--pp-gold)]"
                      }`}
                    />
                  </label>
                ))}
              </div>

              <div className="mt-8">
                <div className="mb-3 text-sm font-semibold text-slate-700">Payment method</div>
                <div className="grid gap-3 md:grid-cols-3">
                  {paymentOptions.map((option) => {
                    const Icon = option.icon;
                    const active = paymentMethod === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setPaymentMethod(option.value)}
                        className={`rounded-[24px] border px-4 py-5 text-left transition ${
                          active
                            ? "border-[var(--pp-gold)] bg-[var(--pp-charcoal)] text-white"
                            : "border-black/5 bg-slate-50 text-slate-700"
                        }`}
                      >
                        <Icon size={18} className={active ? "text-[var(--pp-gold-soft)]" : "text-slate-400"} />
                        <div className="mt-4 text-base font-bold">{option.label}</div>
                        <div className={`mt-1 text-sm ${active ? "text-slate-300" : "text-slate-500"}`}>
                          {option.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {paymentMethod === "mobile-money" && (
                <div className="mt-6">
                  <div className="mb-3 text-sm font-semibold text-slate-700">Mobile money network</div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {mobileMoneyNetworks.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setMobileNetwork(option.value)}
                        className={`rounded-[24px] border px-4 py-4 text-sm font-semibold transition ${
                          mobileNetwork === option.value
                            ? "border-[var(--pp-gold)] bg-[var(--pp-charcoal)] text-white"
                            : "border-black/5 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    We will send a prompt to <span className="font-semibold text-slate-900">{customer.phone}</span> and
                    save the order as initiated while the backend polls for the final payment status for up to 15 minutes.
                  </p>
                </div>
              )}

              {error && (
                <div className="mt-6 flex items-start gap-3 rounded-[24px] border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-600">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="mt-8 rounded-[28px] bg-[var(--pp-charcoal)] p-5 text-white">
                <div className="flex items-start gap-3">
                  <Ticket size={18} className="mt-1 text-[var(--pp-gold-soft)]" />
                    <div>
                      <div className="font-semibold">Ticket delivery</div>
                      <p className="mt-1 text-sm leading-7 text-slate-300">
                        After initiation, the backend saves the order, polls the mobile money status for up to 15 minutes,
                        and generates your QR ticket as soon as payment succeeds.
                      </p>
                    </div>
                  </div>
                </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full rounded-full bg-[var(--pp-gold)] px-5 py-4 text-base font-semibold text-[var(--pp-charcoal)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? paymentMethod === "mobile-money"
                    ? "Initiating mobile payment..."
                    : "Processing payment..."
                  : paymentMethod === "mobile-money"
                    ? `Initiate payment for ${formatCurrency(total)}`
                    : `Pay ${formatCurrency(total)}`}
              </button>
            </form>

            <aside className="space-y-6">
              <div className="surface-card overflow-hidden">
                <img src={event.image} alt={event.title} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{event.category}</div>
                  <h2 className="mt-2 text-3xl font-bold text-slate-900">{event.title}</h2>
                  <p className="mt-3 text-sm text-slate-500">{formatEventDate(event.date, event.time)}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {event.venue}, {event.city}
                  </p>
                </div>
              </div>

              <div className="surface-card p-6">
                <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Order summary</div>
                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>
                      {selectedTier.name} x {quantity}
                    </span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Service fee</span>
                    <span>{formatCurrency(fee)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-black/5 pt-4 text-lg font-bold text-slate-900">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
