import { ArrowDown } from "lucide-react";
import { AppointmentCTA } from "../components/AppointmentCTA";
import { PageHero } from "../components/PageHero";
import { TreatmentCard } from "../components/TreatmentCard";
import { treatments } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePublicLayout } from "../layouts/PublicLayout";

export function TreatmentsPage() {
  usePageMeta(
    "Dental Treatments",
    "Explore thoughtful dental treatments at Ethic Dental Clinic, from cleaning and whitening to implants and aligners.",
  );
  const { openAppointment } = usePublicLayout();
  return (
    <>
      <PageHero
        eyebrow="Thoughtful treatment"
        title={
          <>
            Care for every{" "}
            <em className="not-italic text-[#b08b00]">kind of smile.</em>
          </>
        }
        description="Explore a considered range of dental care, designed around clear communication, comfort and your individual needs."
      >
        <a
          href="#treatment-list"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-3 text-sm font-bold hover:bg-white/60"
        >
          Explore treatments <ArrowDown size={16} />
        </a>
      </PageHero>
      <section id="treatment-list" className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((item, index) => (
              <TreatmentCard
                key={item.title}
                treatment={item}
                index={index}
                onEnquire={openAppointment}
              />
            ))}
          </div>
        </div>
      </section>
      <AppointmentCTA onAppointment={() => openAppointment()} />
    </>
  );
}
