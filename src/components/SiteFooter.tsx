import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory pb-24 pt-12 md:pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.2fr_.8fr_.8fr] lg:px-12">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-ink">
            Personalized, ethical and comfortable dental care for a healthier,
            brighter smile.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
            Contact
          </p>
          <div className="mt-4 grid gap-3 text-sm text-ink">
            <a
              href="tel:+917788996778"
              className="flex items-center gap-2 hover:text-charcoal"
            >
              <Phone size={15} /> +91 77889 96778
            </a>
            <a
              href="https://wa.me/917788996778?text=Hello%20Ethic%20Dental%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment."
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-charcoal"
            >
              <MessageCircle size={15} /> WhatsApp us
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 shrink-0" size={15} /> No. 1B, Vivaan
              Arcade, Sathy Road, above Canara Bank, Ramakrishnapuram,
              Coimbatore, Tamil Nadu – 641038
            </p>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
            Hours & social
          </p>
          <p className="mt-4 text-sm leading-6 text-ink">
            Monday to Friday: 9:00 AM &ndash; 7:00 PM
          </p>
          <p className="mt-1 text-sm leading-6 text-ink">
            Weekend timings: Please call to confirm.
          </p>
          <a
            href="https://www.instagram.com/ethic_dentistcoimbatore/"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-2 text-sm text-ink hover:text-charcoal"
          >
            <Instagram size={15} /> @ethic_dentistcoimbatore
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-charcoal/10 px-5 pt-6 text-center text-xs text-ink sm:flex-row sm:px-8 sm:text-left lg:px-12">
        <p>
          © {new Date().getFullYear()} Ethic Dental Clinic. All rights reserved.
        </p>
        <p>Patient-first care, always.</p>
      </div>
    </footer>
  );
}
