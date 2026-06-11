import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AdinkraPattern, AdinkraSymbol, KenteStripe } from "../common/GhanaMotifs";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[var(--pp-charcoal)] py-16 text-white">
      {/* Kente-cloth band across the top edge */}
      <KenteStripe className="absolute inset-x-0 top-0" />
      {/* Faint Adinkra watermark across the whole footer */}
      <AdinkraPattern color="#FCD116" opacity={0.05} />

      <div className="section-frame relative">
        <div className="dark-card relative mb-8 overflow-hidden p-8 sm:p-10">
          <AdinkraSymbol
            name="sankofa"
            color="#FCD116"
            className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-10"
          />
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)]">
                <AdinkraSymbol name="adinkrahene" color="currentColor" className="h-4 w-4" />
                Ticketing + gate ops
              </div>
              <h2 className="mb-4 text-4xl font-bold text-white">
                Launch screenings, move inventory fast, and control entry from one admin panel.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-slate-300">
                Ghana Cinema Train combines public discovery, checkout, QR ticket delivery, sales reporting, and scanner-based gate
                control in one stack.
              </p>
            </div>

            <div className="space-y-4 rounded-[24px] border border-white/10 bg-white/5 p-6">
              <Link
                to="/screenings"
                className="flex items-center justify-between rounded-2xl bg-[var(--pp-gold)] px-5 py-4 font-semibold text-[var(--pp-charcoal)] transition-transform hover:translate-y-[-1px]"
              >
                Browse screenings
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)]">Ghana Cinema Train</div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              A full-stack ticketing app for exhibitors, cinemas, and alternative venues that need a fast screening
              sales workflow.
            </p>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="font-semibold text-white">Explore</div>
            <Link to="/screenings" className="block hover:text-[var(--pp-gold-soft)]">
              Screenings marketplace
            </Link>
            <Link to="/tickets" className="block hover:text-[var(--pp-gold-soft)]">
              Ticket lookup
            </Link>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="font-semibold text-white">Platform</div>
            <div>Checkout with mobile money, card, or bank transfer flows</div>
            <div>Ticket QR generation and scanner-ready payloads</div>
            <div>Exhibitor analytics, order ops, and gate validation</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
