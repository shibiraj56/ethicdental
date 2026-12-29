import { MessageCircle, Phone } from "lucide-react";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-charcoal/10 bg-ivory/95 p-3 shadow-[0_-8px_30px_rgba(17,17,17,.1)] backdrop-blur md:hidden">
      <a
        href="tel:+917788996778"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal py-3 text-sm font-bold text-white"
      >
        <Phone size={16} /> Call
      </a>
      <a
        href="https://wa.me/917788996778?text=Hello%20Ethic%20Dental%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment."
        target="_blank"
        rel="noreferrer"
        aria-label="Message Ethic Dental Clinic on WhatsApp"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-bold text-charcoal"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
    </div>
  );
}
