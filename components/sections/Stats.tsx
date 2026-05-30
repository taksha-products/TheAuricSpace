"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCountUp } from "@/lib/useCountUp";

type CountStat = {
  kind: "count";
  end: number;
  suffix: string;
  label: string;
};

type TextStat = {
  kind: "text";
  text: string;
  label: string;
};

type Stat = CountStat | TextStat;

const stats: Stat[] = [
  { kind: "count", end: 150, suffix: "+", label: "Projects" },
  { kind: "count", end: 10, suffix: "+", label: "Years Experience" },
  { kind: "text", text: "Pan India", label: "Presence" },
  { kind: "count", end: 100, suffix: "%", label: "Satisfaction" },
];

function StatNumber({
  end,
  suffix,
  trigger,
}: {
  end: number;
  suffix: string;
  trigger: boolean;
}) {
  const value = useCountUp({ end, duration: 1800, trigger });
  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  return (
    <section className="border-b border-mist-grey bg-ivory text-deep-black">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container-px mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 3xl:max-w-screen-2xl"
      >
        {stats.map((stat, i) => {
          const isLast = i === stats.length - 1;
          // Mobile / tablet (2-up grid): horizontal divider between the two rows.
          // Desktop (lg, 4-up row): vertical dividers between columns.
          const dividerClasses = [
            "border-mist-grey",
            i < 2 ? "border-b lg:border-b-0" : "",
            !isLast ? "lg:border-r" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center gap-2 px-3 py-10 text-center sm:px-4 md:py-14 lg:py-16 ${dividerClasses}`}
            >
              {stat.kind === "count" ? (
                <span className="font-heading text-4xl font-bold text-deep-black sm:text-5xl lg:text-6xl">
                  <StatNumber
                    end={stat.end}
                    suffix={stat.suffix}
                    trigger={inView}
                  />
                </span>
              ) : (
                // Smaller size + whitespace-nowrap so multi-word values like
                // "Pan India" stay on a single line in the narrow mobile cell.
                <span className="whitespace-nowrap font-heading text-3xl font-bold text-deep-black sm:text-4xl lg:text-5xl">
                  {stat.text}
                </span>
              )}
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-stone-grey sm:text-xs sm:tracking-[0.22em] md:text-sm">
                {stat.label}
              </span>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
