import { Menu, Ticket, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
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
              ? "border-black/5 bg-white/95 shadow-[0_18px_45px_rgba(15,10,5,0.14)] backdrop-blur"
              : "border-[#d8c29b] bg-[#fbf2df]/96 shadow-[0_18px_45px_rgba(15,10,5,0.18)] backdrop-blur"
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--pp-gold)] text-[var(--pp-charcoal)]">
              <Ticket size={18} />
            </div>
            <div className="min-w-0">
              <div className={`text-xs font-bold uppercase tracking-[0.2em] ${isScrolled ? "text-slate-500" : "text-[#9c6a1b]"}`}>
                Ghana Cinema Train
              </div>
              <div className={`truncate text-base font-bold ${isScrolled ? "text-slate-900" : "text-[var(--pp-charcoal)]"}`}>
                Event Command Center
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-1 rounded-full bg-black/5 p-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `pill-button px-4 py-2 ${
                      isActive
                        ? "bg-[var(--pp-charcoal)] text-white shadow-[0_12px_25px_rgba(15,18,23,0.18)]"
                        : "text-slate-700 hover:bg-white/80"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <Link
              to="/events"
              className="pill-button gold-glow bg-[var(--pp-gold)] px-5 py-3 text-[var(--pp-charcoal)] hover:translate-y-[-1px]"
            >
              Browse live events
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/5 text-[var(--pp-charcoal)] md:hidden"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-3 rounded-[24px] border border-black/5 bg-[#fbf2df]/98 p-3 shadow-[0_18px_45px_rgba(15,10,5,0.14)] backdrop-blur md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-semibold ${
                    isActive ? "bg-[var(--pp-charcoal)] text-white" : "text-slate-700 hover:bg-white/70"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/events"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-2xl bg-[var(--pp-gold)] px-4 py-3 text-sm font-semibold text-[var(--pp-charcoal)]"
            >
              Browse live events
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
