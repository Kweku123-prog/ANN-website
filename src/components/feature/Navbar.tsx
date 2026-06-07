import { Menu, Ticket, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/screenings", label: "Screenings" },
  { to: "/for-exhibitors", label: "For Exhibitors" },
  { to: "/tickets", label: "My Tickets" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto w-full max-w-6xl">
        <div
          className={`flex items-center justify-between rounded-[28px] border px-4 py-3 transition-all sm:px-5 ${
            isScrolled
              ? "border-line bg-white/95 shadow-[0_18px_45px_rgba(15,10,5,0.14)] backdrop-blur dark:border-white/10 dark:bg-[#171b22]/95"
              : "border-[#d8c29b] bg-[#fbf2df]/96 shadow-[0_18px_45px_rgba(15,10,5,0.18)] backdrop-blur dark:border-white/10 dark:bg-[#1d232d]/96"
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--pp-gold)] text-[var(--pp-charcoal)]">
              <Ticket size={18} />
            </div>
            <div className="min-w-0">
              <div className={`text-xs font-bold uppercase tracking-[0.2em] ${isScrolled ? "text-muted-foreground dark:text-slate-400" : "text-[#9c6a1b] dark:text-[var(--pp-gold-soft)]"}`}>
                Ghana Cinema Train
              </div>
              <div className={`truncate text-base font-bold ${isScrolled ? "text-foreground dark:text-white" : "text-[var(--pp-charcoal)] dark:text-white"}`}>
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
                        : "text-muted-foreground hover:bg-white/80 dark:text-slate-300 dark:hover:bg-white/10"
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

        {isOpen && (
          <div className="mt-3 rounded-[24px] border border-line bg-[#fbf2df]/98 p-3 shadow-[0_18px_45px_rgba(15,10,5,0.14)] backdrop-blur dark:border-white/10 dark:bg-[#1d232d]/98 md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-semibold ${
                    isActive ? "bg-[var(--pp-charcoal)] text-white dark:bg-[var(--pp-gold)] dark:text-[var(--pp-charcoal)]" : "text-muted-foreground hover:bg-white/70 dark:text-slate-300 dark:hover:bg-white/10"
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
        )}
      </div>
    </nav>
  );
}
