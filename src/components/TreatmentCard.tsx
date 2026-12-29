import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { Treatment } from "../data/site";

export function TreatmentCard({
  treatment,
  index,
  onEnquire,
}: {
  treatment: Treatment;
  index: number;
  onEnquire: (title: string) => void;
}) {
  const Icon = treatment.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-[0_8px_35px_rgba(17,17,17,.05)]"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={treatment.image}
          alt={`${treatment.title} treatment`}
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
          0{index + 1}
        </span>
        <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-gold text-charcoal">
          <Icon size={19} />
        </span>
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b08b00]">
          {treatment.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-2xl">{treatment.title}</h2>
        <p className="mt-3 text-sm leading-6 text-ink">
          {treatment.description}
        </p>
        <button
          onClick={() => onEnquire(treatment.title)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Enquire about this treatment <ArrowUpRight size={15} />
        </button>
      </div>
    </motion.article>
  );
}
