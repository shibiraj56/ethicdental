import { ArrowUpRight, Check, ChevronRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { AppointmentCTA } from "../components/AppointmentCTA";
import { TreatmentCard } from "../components/TreatmentCard";
import { treatments, trustPoints } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePublicLayout } from "../layouts/PublicLayout";

export function HomePage() {
  usePageMeta(
    "Your Smile, Our Commitment",
    "Ethic Dental Clinic offers personalized, ethical and comfortable dental care for a healthier, brighter smile.",
  );
  const { openAppointment } = usePublicLayout();
  return (
    <>
      <section className="relative isolate min-h-[740px] overflow-hidden bg-[#f7f0df] pt-32">
        <div className="absolute -right-32 -top-32 -z-10 size-[520px] rounded-full bg-soft-gold/70 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-12 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.25em] text-ink">
              <span className="h-px w-8 bg-gold" />
              Care, with integrity
            </p>
            <h1 className="max-w-xl font-display text-6xl leading-[.98] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              Your Smile,{" "}
              <em className="not-italic text-[#b08b00]">Our Commitment.</em>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-ink">
              Personalized, ethical and comfortable dental care for a healthier,
              brighter smile.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openAppointment()}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold text-charcoal shadow-[0_8px_25px_rgba(244,196,0,.25)] transition hover:-translate-y-0.5 hover:bg-[#ffd52f]"
              >
                Book an Appointment <ArrowUpRight size={17} />
              </button>
              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 rounded-full px-4 py-4 text-sm font-bold text-charcoal hover:bg-white/60"
              >
                Explore treatments <ChevronRight size={17} />
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -bottom-5 -left-5 z-10 rounded-2xl bg-charcoal p-4 text-white shadow-xl sm:-left-8 sm:p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gold" size={22} />
                <div>
                  <p className="text-sm font-bold">Care you can trust</p>
                  <p className="text-xs text-white/60">
                    Every step, explained clearly
                  </p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] rounded-br-[7rem] border-[10px] border-white shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=90"
                alt="Patient receiving gentle dental care"
                className="h-[430px] w-full object-cover sm:h-[550px]"
              />
            </div>
            <div className="absolute -right-4 -top-4 grid size-20 place-items-center rounded-full bg-gold text-center text-[10px] font-bold uppercase leading-3 tracking-widest text-charcoal shadow-lg">
              Smile
              <br />
              brighter
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-charcoal py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3 lg:px-12">
          {trustPoints.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5">
              <div className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-charcoal">
                <Icon size={21} />
              </div>
              <div>
                <h2 className="font-display text-2xl">{title}</h2>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/60">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
                Thoughtful treatment
              </p>
              <h2 className="font-display text-5xl sm:text-6xl">
                Care for every
                <br />
                <em className="not-italic text-[#b08b00]">kind of smile.</em>
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-bold"
            >
              View all treatments <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {treatments.slice(0, 4).map((item, index) => (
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
      <section className="bg-[#f7f0df] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[2rem] rounded-tl-[7rem] border-[10px] border-white shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85"
                alt="Bright, welcoming dental clinic interior"
                className="h-[480px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-gold px-5 py-4 text-sm font-bold shadow-lg sm:-right-10">
              <span className="block font-display text-3xl">100%</span>
              <span className="text-xs uppercase tracking-widest">
                Patient-first care
              </span>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              A better kind of dental visit
            </p>
            <h2 className="font-display text-5xl leading-tight sm:text-6xl">
              Dentistry that feels{" "}
              <em className="not-italic text-[#b08b00]">human.</em>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-ink">
              At Ethic Dental Clinic, we believe good dentistry starts with
              listening. Our promise is simple: honest recommendations,
              comfortable treatment and a clear plan for your smile.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-4 text-sm font-bold text-white transition hover:bg-gold hover:text-charcoal"
            >
              Discover our approach <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-[#b08b00]">
              A calm, clear journey
            </p>
            <h2 className="font-display text-5xl sm:text-6xl">
              From first hello
              <br />
              <em className="not-italic text-[#b08b00]">
                to feeling confident.
              </em>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                "01",
                "Tell us what you need",
                "Begin with a simple enquiry and share what would make your visit comfortable.",
              ],
              [
                "02",
                "Understand your options",
                "Receive clear, considered guidance before deciding on your next step.",
              ],
              [
                "03",
                "Move forward at your pace",
                "Your care plan should feel informed, personal and right for you.",
              ],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="rounded-3xl border border-charcoal/10 bg-white p-7"
              >
                <span className="text-sm font-bold text-[#b08b00]">
                  {number}
                </span>
                <h3 className="mt-10 font-display text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink">{text}</p>
                <Check className="mt-8 text-gold" size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <AppointmentCTA onAppointment={() => openAppointment()} />
    </>
  );
}
