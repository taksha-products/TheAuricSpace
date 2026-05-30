"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow ? (
        <div
          className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-auric-gold ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="block h-px w-8 bg-auric-gold" aria-hidden />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <motion.h2
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <p
          className={`text-base leading-relaxed text-deep-black/70 md:text-lg ${
            isCenter ? "max-w-2xl" : "max-w-2xl"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
