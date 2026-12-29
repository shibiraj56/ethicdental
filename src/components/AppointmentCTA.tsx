import { ArrowUpRight, MessageCircle } from "lucide-react";

export function AppointmentCTA({
  onAppointment,
  compact = false,
}: {
  onAppointment: () => void;
  compact?: boolean;
}) {
  return (
    <section
      className={`${compact ? "bg-[#f7f0df]" : "bg-gold"} px-5 py-20 sm:px-8 sm:py-24`}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
        <div>
          <p
            className={`mb-3 text-xs font-bold uppercase tracking-[.25em] ${compact ? "text-[#b08b00]" : "text-charcoal/60"}`}
          >
            Your next step
          </p>
          <h2 className="font-display text-5xl leading-none sm:text-6xl">
            Ready to feel good
            <br />
            about your smile?
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onAppointment}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-charcoal"
          >
            Book an Appointment <ArrowUpRight size={17} />
          </button>
          <a
            href="https://wa.me/917788996778?text=Hello%20Ethic%20Dental%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment."
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-charcoal/20 px-7 py-4 text-sm font-bold text-charcoal transition hover:bg-white"
          >
            <MessageCircle size={17} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
