import { Clock3, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { AppointmentCTA } from "../components/AppointmentCTA";
import { PageHero } from "../components/PageHero";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePublicLayout } from "../layouts/PublicLayout";

const address =
  "No. 1B, Vivaan Arcade, Sathy Road, above Canara Bank, Ramakrishnapuram, Coimbatore, Tamil Nadu – 641038";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const details = [
  [Phone, "Phone", "+91 77889 96778"],
  [MessageCircle, "WhatsApp", "+91 77889 96778"],
  [MapPin, "Address", address],
  [Instagram, "Instagram", "@ethic_dentistcoimbatore"],
  [Clock3, "Opening hours", "Monday to Friday: 9:00 AM – 7:00 PM"],
] as const;
export function ContactPage() {
  usePageMeta(
    "Contact Ethic Dental Clinic",
    "Contact Ethic Dental Clinic for treatment enquiries, clinic information and appointment conversations.",
  );
  const { openAppointment } = usePublicLayout();
  return (
    <>
      <PageHero
        eyebrow="Come say hello"
        title={
          <>
            Let's make your{" "}
            <em className="not-italic text-[#b08b00]">smile the story.</em>
          </>
        }
        description="Find Ethic Dental Clinic in Ramakrishnapuram, Coimbatore, or send a private enquiry to begin a conversation about your care."
      >
        <button
          onClick={() => openAppointment()}
          className="rounded-full bg-gold px-6 py-4 text-sm font-bold text-charcoal hover:bg-[#ffd52f]"
        >
          Send an enquiry
        </button>
      </PageHero>
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              Contact details
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              We are here
              <br />
              <em className="not-italic text-[#b08b00]">to listen.</em>
            </h2>
            <p className="mt-6 max-w-md leading-7 text-ink">
              Use the enquiry form to tell us what you need. A clinic team
              member can follow up with clear, considered guidance.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {details.map(([Icon, title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-charcoal/10 bg-white p-5"
              >
                <Icon className="text-[#b08b00]" size={22} />
                <h3 className="mt-5 font-bold">{title}</h3>
                {title === "Phone" ? (
                  <a
                    href="tel:+917788996778"
                    className="mt-1 block text-sm leading-6 text-ink hover:text-charcoal"
                  >
                    {text}
                  </a>
                ) : title === "WhatsApp" ? (
                  <a
                    href="https://wa.me/917788996778?text=Hello%20Ethic%20Dental%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment."
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-sm leading-6 text-ink hover:text-charcoal"
                  >
                    {text}
                  </a>
                ) : title === "Instagram" ? (
                  <a
                    href="https://www.instagram.com/ethic_dentistcoimbatore/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-sm leading-6 text-ink hover:text-charcoal"
                  >
                    {text}
                  </a>
                ) : (
                  <p className="mt-1 text-sm leading-6 text-ink">{text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#f7f0df] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              Find the clinic
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              Find your way{" "}
              <em className="not-italic text-[#b08b00]">with confidence.</em>
            </h2>
          </div>
          <div className="grid min-h-[320px] place-items-center rounded-[2rem] border border-dashed border-charcoal/20 bg-ivory p-8 text-center">
            <div>
              <MapPin className="mx-auto text-[#b08b00]" size={32} />
              <p className="mt-4 font-display text-3xl">
                Map search for the clinic address
              </p>
              <p className="mt-2 text-sm text-ink">
                This button searches the confirmed address. The exact map pin
                will be verified before embedding.
              </p>
              <p className="mt-2 text-sm text-ink">
                Weekend timings: Please call to confirm.
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white hover:bg-gold hover:text-charcoal"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
      <AppointmentCTA onAppointment={() => openAppointment()} />
    </>
  );
}
