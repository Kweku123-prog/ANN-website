import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/screenings", label: "Screenings" },
  { to: "/for-exhibitors", label: "For Exhibitors" },
  { to: "/tickets", label: "My Tickets" },
];

// Ghana flag colours wrapped around the navbar as a conic-gradient border.
const FLAG_BORDER =
  "bg-[conic-gradient(from_135deg,#006B3F,#CE1126,#FCD116,#006B3F)]";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Ghana flag tricolor accent strip across the very top of the site */}
      <div className="fixed inset-x-0 top-0 z-[60] flex h-1.5" aria-hidden="true">
        <span className="h-full w-[28%] bg-[#006B3F]" />
        <span className="h-full w-[9%] bg-[#CE1126]" />
        <span className="h-full flex-1 bg-[#FCD116]" />
      </div>
      <nav className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto w-full max-w-6xl">
          <div
            className={`rounded-[30px] p-[2.5px] shadow-[0_18px_45px_rgba(15,10,5,0.18)] ${FLAG_BORDER}`}
          >
            <div className="flex items-center justify-between rounded-[28px] bg-white px-4 py-3 dark:bg-[#171b22] sm:px-5">
              <Link to="/" className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-black/10 dark:ring-white/15">
                  <svg viewBox="0 0 60 60" className="h-full w-full" role="img" aria-label="Ghana flag">
                    <rect width="60" height="20" y="0" fill="#CE1126" />
                    <rect width="60" height="20" y="20" fill="#FCD116" />
                    <rect width="60" height="20" y="40" fill="#006B3F" />
                    <polygon
                      points="30,19 32.6,26.4 40.5,26.6 34.2,31.4 36.5,38.9 30,34.4 23.5,38.9 25.8,31.4 19.5,26.6 27.4,26.4"
                      fill="#000000"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#9c6a1b] dark:text-[var(--pp-gold-soft)]">
                    Ghana Cinema Train
                  </div>
                  <div className="truncate text-base font-bold text-[var(--pp-charcoal)] dark:text-white">
                    Screening Hub
                  </div>
                </div>
              </Link>

              <div className="hidden items-center gap-3 md:flex">
                <div className="flex items-center gap-1 rounded-full bg-black/5 p-1 dark:bg-white/10">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `pill-button px-4 py-2 ${
                          isActive
                            ? "bg-[var(--pp-charcoal)] text-white shadow-[0_12px_25px_rgba(15,18,23,0.18)] dark:bg-[var(--pp-gold)] dark:text-[var(--pp-charcoal)]"
                            : "text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>

                <ThemeToggle />

                <Link
                  to="/screenings"
                  className="pill-button gold-glow bg-[var(--pp-gold)] px-5 py-3 text-[var(--pp-charcoal)] hover:translate-y-[-1px]"
                >
                  Browse screenings
                </Link>
              </div>

              <div className="flex items-center gap-2 md:hidden">
                <ThemeToggle />
                <button
                  type="button"
                  aria-label="Toggle navigation"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/5 text-[var(--pp-charcoal)] dark:bg-white/10 dark:text-white"
                  onClick={() => setIsOpen((value) => !value)}
                >
                  {isOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>
          </div>

          {isOpen && (
            <div
              className={`mt-3 rounded-[26px] p-[2.5px] shadow-[0_18px_45px_rgba(15,10,5,0.14)] md:hidden ${FLAG_BORDER}`}
            >
              <div className="rounded-[24px] bg-white p-3 dark:bg-[#1d232d]">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 text-sm font-semibold ${
                        isActive
                          ? "bg-[var(--pp-charcoal)] text-white dark:bg-[var(--pp-gold)] dark:text-[var(--pp-charcoal)]"
                          : "text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/screenings"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-2xl bg-[var(--pp-gold)] px-4 py-3 text-sm font-semibold text-[var(--pp-charcoal)]"
                >
                  Browse screenings
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
