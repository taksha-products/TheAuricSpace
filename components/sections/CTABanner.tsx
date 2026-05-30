"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

type CTABannerProps = {
  title?: ReactNode;
  subtitle?: string;
  buttonLabel?: string;
  buttonHref?: string;
};

export default function CTABanner({
  title = (
    <>
      Ready to Build Your
      <br />
      Dream Space?
    </>
  ),
  subtitle = "Get a free consultation with our expert team today.",
  buttonLabel = "Talk to Us Today",
  buttonHref = "/contact",
}: CTABannerProps = {}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-auric-gold via-[#D2A93C] to-champagne-gold">
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(10,10,10,0.18) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-[3rem] border-2 border-deep-black/20 animate-[spin_40s_linear_infinite]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-[32rem] w-[32rem] rotate-45 border border-deep-black/15 animate-[spin_60s_linear_infinite_reverse]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-deep-black/10 animate-[spin_50s_linear_infinite]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="container-px relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 py-16 text-center text-deep-black md:gap-8 md:py-20"
      >
        <h2 className="font-heading text-2xl font-bold leading-[1.1] tracking-tight sm:text-3xl md:text-4xl md:leading-[1.05] lg:text-5xl xl:text-6xl 3xl:text-7xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm text-deep-black/80 sm:text-base md:text-lg">
          {subtitle}
        </p>
        <div className="w-full max-w-sm md:w-auto md:max-w-none">
          <Button
            href={buttonHref}
            variant="dark"
            size="lg"
            className="!w-full md:!w-auto"
          >
            {buttonLabel} <ArrowUpRight size={18} />
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
