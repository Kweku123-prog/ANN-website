import { ArrowRight, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-24 bg-[var(--pp-charcoal)] py-16 text-white">
      <div className="section-frame">
        <div className="dark-card mb-8 overflow-hidden p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)]">
                Ticketing + gate ops
              </div>
              <h2 className="mb-4 text-4xl font-bold text-white">
                Launch events, move inventory fast, and control entry from one admin panel.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-slate-300">
                PulsePass combines public discovery, checkout, QR ticket delivery, sales reporting, and scanner-based gate
                control in one stack.
              </p>
            </div>

            <div className="space-y-4 rounded-[24px] border border-white/10 bg-white/5 p-6">
              <Link
                to="/events"
                className="flex items-center justify-between rounded-2xl bg-[var(--pp-gold)] px-5 py-4 font-semibold text-[var(--pp-charcoal)] transition-transform hover:translate-y-[-1px]"
              >
                Browse live events
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/admin/login"
                className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 font-semibold text-white hover:bg-white/5"
              >
                Open admin workspace
                <Ticket size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--pp-gold-soft)]">PulsePass</div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              A full-stack ticketing app for promoters, venue operators, and communities that need a fast event sales
              workflow.
            </p>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="font-semibold text-white">Explore</div>
            <Link to="/events" className="block hover:text-[var(--pp-gold-soft)]">
              Events marketplace
            </Link>
            <Link to="/tickets" className="block hover:text-[var(--pp-gold-soft)]">
              Ticket lookup
            </Link>
            <Link to="/admin/login" className="block hover:text-[var(--pp-gold-soft)]">
              Admin login
            </Link>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="font-semibold text-white">Platform</div>
            <div>Checkout with mobile money, card, or bank transfer flows</div>
            <div>Ticket QR generation and scanner-ready payloads</div>
            <div>Organizer analytics, order ops, and gate validation</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
