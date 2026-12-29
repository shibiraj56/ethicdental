import { motion } from "motion/react";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f0df] pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="absolute -right-40 -top-32 -z-10 size-[520px] rounded-full bg-soft-gold/70 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.25em] text-ink">
            <span className="h-px w-8 bg-gold" />
            {eyebrow}
          </p>
          <h1 className="font-display text-6xl leading-[.98] tracking-tight sm:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
