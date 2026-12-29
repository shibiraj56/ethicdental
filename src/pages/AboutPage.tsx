import {
  ArrowUpRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { AppointmentCTA } from "../components/AppointmentCTA";
import { PageHero } from "../components/PageHero";
import { trustPoints } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePublicLayout } from "../layouts/PublicLayout";

export function AboutPage() {
  usePageMeta(
    "About Ethic Dental Clinic",
    "Meet Dr. Ramya Sivaraj, MDS – Oral and Maxillofacial Surgeon, and learn about Ethic Dental Clinic's patient-first approach.",
  );
  const { openAppointment } = usePublicLayout();
  return (
    <>
      <PageHero
        eyebrow="A better kind of dental visit"
        title={
          <>
            Dentistry that feels{" "}
            <em className="not-italic text-[#b08b00]">human.</em>
          </>
        }
        description="Ethic Dental Clinic is built around a simple idea: good dentistry starts with listening and grows through trust."
      >
        <button
          onClick={() => openAppointment()}
          className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-4 text-sm font-bold text-white hover:bg-gold hover:text-charcoal"
        >
          Start a conversation <ArrowUpRight size={17} />
        </button>
      </PageHero>
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="overflow-hidden rounded-[2rem] rounded-tl-[7rem] border-[10px] border-white shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1000&q=85"
              alt="Welcoming dental care environment"
              className="h-[500px] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              Our introduction
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              Care that begins with{" "}
              <em className="not-italic text-[#b08b00]">listening.</em>
            </h2>
            <p className="mt-6 leading-8 text-ink">
              Every smile has a different story. Our role is to understand
              yours, explain the available options clearly and help you make a
              decision that feels comfortable and informed.
            </p>
            <p className="mt-4 leading-8 text-ink">
              This page will be completed with the clinic's official story, team
              details and photographs once they are confirmed.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-charcoal py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-gold">
              Why choose Ethic
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              A thoughtful standard
              <br />
              for every visit.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {trustPoints.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7"
              >
                <div className="grid size-12 place-items-center rounded-full bg-gold text-charcoal">
                  <Icon size={21} />
                </div>
                <h3 className="mt-8 font-display text-3xl">{title}</h3>
                <p className="mt-3 leading-7 text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#f7f0df] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
                Clinic values
              </p>
              <h2 className="mt-4 font-display text-5xl sm:text-6xl">
                The values behind
                <br />
                <em className="not-italic text-[#b08b00]">the name.</em>
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [
                  Sparkles,
                  "Clarity",
                  "We explain care in language you can understand.",
                ],
                [
                  HeartHandshake,
                  "Respect",
                  "We meet every patient with patience and kindness.",
                ],
                [
                  ShieldCheck,
                  "Integrity",
                  "We keep your wellbeing at the centre of recommendations.",
                ],
              ].map(([Icon, title, text]) => {
                const ValueIcon = Icon as typeof Sparkles;
                return (
                  <motion.div
                    key={title as string}
                    whileHover={{ y: -4 }}
                    className="rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(17,17,17,.04)]"
                  >
                    <ValueIcon className="text-[#b08b00]" size={23} />
                    <h3 className="mt-8 font-display text-2xl">
                      {title as string}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink">
                      {text as string}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              Meet the team
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl">
              People behind
              <br />
              <em className="not-italic text-[#b08b00]">your care.</em>
            </h2>
          </div>
          <div className="rounded-3xl border border-charcoal/10 bg-[#f7f0df] p-8 sm:p-12">
            <div className="grid gap-8 sm:grid-cols-[180px_1fr] sm:items-center">
              <div className="grid aspect-square place-items-center rounded-[2rem] bg-charcoal text-center text-white">
                <p className="font-display text-5xl text-gold">DR</p>
                <p className="mt-2 text-xs uppercase tracking-[.2em] text-white/60">
                  Ethic Dental
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#b08b00]">
                  Doctor
                </p>
                <h3 className="mt-3 font-display text-4xl">
                  Dr. Ramya Sivaraj
                </h3>
                <p className="mt-3 text-lg font-semibold text-charcoal">
                  MDS – Oral and Maxillofacial Surgeon
                </p>
                <p className="mt-4 max-w-xl text-sm leading-6 text-ink">
                  Official clinic-approved photography and additional team
                  details can be added when provided.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AppointmentCTA onAppointment={() => openAppointment()} compact />
    </>
  );
}
