"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

const lineOne = ["We", "Build", "Spaces"];
const lineTwo = ["That", "Define", "Generations"];

const headlineContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.35,
    },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

// Detect mobile viewport so we can disable parallax (parallax causes jank on
// mobile and the bg image is portrait there anyway).
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isMobile;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-deep-black text-ivory"
    >
      {/* Mobile background — portrait crop, parallax disabled for performance. */}
      <div
        className="absolute inset-0 md:hidden"
        aria-hidden
      >
        <Image
          src="/images/hero-bg-mobile.png"
          alt="Premium architectural construction project by The Auric Space at golden hour"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Tablet+ background — landscape crop with parallax. */}
      <motion.div
        style={isMobile ? undefined : { y: bgY }}
        className="absolute inset-x-0 -top-[15%] hidden h-[130%] md:block"
        aria-hidden
      >
        <Image
          src="/images/hero-bg.png"
          alt="Premium architectural construction project by The Auric Space in Mangalore"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/55 md:bg-black/50" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-deep-black/90 to-transparent md:h-40"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="hero-orb-1 absolute -left-32 -top-40 h-72 w-72 rounded-full bg-auric-gold/30 opacity-30 blur-3xl md:h-[28rem] md:w-[28rem] md:opacity-70" />
        <div className="hero-orb-2 absolute -bottom-44 -right-24 h-80 w-80 rounded-full bg-champagne-gold/25 opacity-30 blur-3xl md:h-[34rem] md:w-[34rem] md:opacity-70" />
      </div>

      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-[0.08] mix-blend-overlay md:block"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <filter id="hero-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-noise)" />
      </svg>

      <motion.div
        style={isMobile ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-px relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center text-center 3xl:max-w-screen-2xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mb-5 text-[10px] font-semibold uppercase tracking-[0.32em] text-auric-gold sm:tracking-[0.42em] md:mb-7 md:text-xs"
        >
          Mangalore <span className="mx-1 text-auric-gold/80">•</span> Pan India
        </motion.p>

        <motion.h1
          variants={headlineContainer}
          initial="hidden"
          animate="show"
          className="max-w-[20ch] font-heading text-4xl font-bold leading-[1.05] tracking-tight md:max-w-5xl md:text-5xl md:leading-[1.02] lg:text-6xl xl:text-7xl"
        >
          <span className="block">
            {lineOne.map((word, i) => (
              <span
                key={`l1-${word}-${i}`}
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  variants={wordVariant}
                  className="inline-block pr-[0.22em]"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
          <span className="block">
            {lineTwo.map((word, i) => (
              <span
                key={`l2-${word}-${i}`}
                className="inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  variants={wordVariant}
                  className="inline-block pr-[0.22em]"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: "easeOut" }}
          className="mt-6 max-w-md text-sm leading-relaxed text-ivory/80 md:mt-8 md:max-w-lg md:text-base lg:max-w-2xl lg:text-lg"
        >
          Premium construction, architecture &amp; interior design — trusted by
          clients across Karnataka and India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: "easeOut" }}
          className="mt-8 mb-16 flex w-full max-w-sm flex-col items-stretch gap-3 md:mb-20 md:mt-10 md:max-w-none md:flex-row md:items-center md:justify-center md:gap-4"
        >
          <Button
            href="/projects"
            variant="primary"
            size="lg"
            className="!w-full md:!w-auto"
          >
            View Our Work
          </Button>
          <Button
            href="/contact"
            variant="outline"
            size="lg"
            className="!w-full !border-ivory/70 !text-ivory hover:!border-auric-gold hover:!bg-auric-gold hover:!text-deep-black md:!w-auto"
          >
            Get a Free Quote
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 md:bottom-8"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-10 w-10 place-items-center rounded-full border border-ivory/30 text-ivory/70 backdrop-blur-sm md:h-12 md:w-12"
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
