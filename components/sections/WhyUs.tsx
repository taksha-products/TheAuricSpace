"use client";

import { motion } from "framer-motion";

type Reason = {
  number: string;
  title: string;
  description: string;
};

const reasons: Reason[] = [
  {
    number: "01",
    title: "Expert Team",
    description:
      "Skilled architects, engineers & craftsmen with 10+ years experience.",
  },
  {
    number: "02",
    title: "Premium Materials",
    description:
      "Only certified, high-grade materials for lasting construction.",
  },
  {
    number: "03",
    title: "On-Time Delivery",
    description: "We respect your timeline. Always.",
  },
  {
    number: "04",
    title: "Transparent Pricing",
    description: "No hidden costs. Clear quotations from day one.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-ivory">
      <div className="container-px mx-auto max-w-7xl py-16 md:py-20 3xl:max-w-screen-2xl">
        {/* Heading: eyebrow → mb-3 → title → mb-4 → description */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold">
            <span className="block h-px w-8 bg-auric-gold" aria-hidden />
            <span>Why Us</span>
          </p>
          <h2 className="mb-4 font-heading text-4xl font-bold leading-tight tracking-tight text-deep-black md:text-5xl">
            Built on Trust &amp; Quality
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-deep-black/70 md:text-lg">
            A studio you can rely on at every stage — from your first sketch to
            handover day.
          </p>
        </div>

        {/* 2x2 card grid — capped at mb-12 above */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-8">
          {reasons.map((reason, index) => {
            const fromLeft = index % 2 === 0;
            return (
              <motion.article
                key={reason.number}
                initial={{ opacity: 0, x: fromLeft ? -48 : 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.05 * index,
                }}
                className="relative overflow-hidden rounded-2xl border border-mist-grey/60 border-l-4 border-l-auric-gold bg-white p-6 transition-all duration-300 hover:bg-auric-gold/5 hover:shadow-md sm:p-7 md:p-8 lg:p-10"
              >
                <span
                  aria-hidden
                  className="font-heading text-5xl font-bold leading-none text-auric-gold/90"
                >
                  {reason.number}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold leading-tight sm:text-2xl md:mt-5 md:text-2xl lg:text-3xl">
                  {reason.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-deep-black/70 md:mt-3 md:text-base">
                  {reason.description}
                </p>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-auric-gold/10 blur-3xl md:h-40 md:w-40"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
