export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="Ethic Dental Clinic home"
    >
      <img
        src="/ethic-dental-logo.svg"
        alt="Ethic Dental Clinic"
        className="size-11 rounded-xl object-cover shadow-[0_0_0_5px_rgba(244,196,0,.18)] transition-transform group-hover:rotate-3"
      />
      <span className="leading-none">
        <span
          className={`block text-[13px] font-bold uppercase tracking-[.24em] ${inverse ? "text-white" : "text-charcoal"}`}
        >
          Ethic
        </span>
        <span
          className={`mt-1 block text-[11px] uppercase tracking-[.19em] ${inverse ? "text-white/60" : "text-ink"}`}
        >
          Dental Clinic
        </span>
      </span>
    </a>
  );
}
