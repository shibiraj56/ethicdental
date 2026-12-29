import { Instagram, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "Treatments", to: "/treatments" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
export function SiteHeader({ onAppointment }: { onAppointment: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Logo />
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary navigation"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${isActive ? "text-charcoal" : "text-charcoal/60 hover:text-charcoal"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="https://www.instagram.com/ethic_dentistcoimbatore/"
            target="_blank"
            rel="noreferrer"
            aria-label="Ethic Dental Clinic on Instagram"
            className="text-charcoal/60 transition hover:text-charcoal"
          >
            <Instagram size={18} />
          </a>
          <button
            onClick={onAppointment}
            className="rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-gold hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            Book Appointment
          </button>
        </nav>
        <button
          className="grid size-11 place-items-center rounded-full border border-charcoal/10 bg-ivory md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <div className="mx-5 rounded-2xl border border-charcoal/10 bg-ivory p-3 shadow-soft md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 font-semibold ${isActive ? "bg-soft-gold" : "hover:bg-soft-gold"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              closeMenu();
              onAppointment();
            }}
            className="mt-1 w-full rounded-xl bg-gold px-4 py-3 text-left font-bold"
          >
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
}
