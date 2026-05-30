"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Calendar, MapPin, X } from "lucide-react";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/ui/PageHero";

const FILTERS = [
  "All",
  "Residential",
  "Commercial",
  "Interior",
  "Renovation",
] as const;
type Filter = (typeof FILTERS)[number];

type Category = Exclude<Filter, "All">;

type Project = {
  id: number;
  title: string;
  category: Category;
  location: string;
  year: string;
  image: string;
  // TODO: Replace with real gallery photos
  gallery: [string, string];
  description: string;
};

// TODO: Replace with real project records (image extensions kept as .png to
// match the placeholder files currently in /public/images).
const projects: Project[] = [
  {
    id: 1,
    title: "Luxury Villa, Mangalore",
    category: "Residential",
    location: "Mangalore, KA",
    year: "2024",
    image: "/images/project-1.png",
    gallery: ["/images/project-1.png", "/images/project-3.png"],
    description:
      "A coastal luxury residence designed around natural light, native stone and warm woods. The brief was a refined family home that ages beautifully — the outcome is a layered, light-filled villa that opens fully to its tropical garden.",
  },
  {
    id: 2,
    title: "Corporate Office, Bengaluru",
    category: "Commercial",
    location: "Bengaluru, KA",
    year: "2023",
    image: "/images/project-2.png",
    gallery: ["/images/project-2.png", "/images/project-4.png"],
    description:
      "A flagship corporate workspace combining glazed facades, restrained interiors and considered lighting. Designed to feel calm yet productive, with collaborative zones, focus rooms and a hospitality-grade reception.",
  },
  {
    id: 3,
    title: "Premium Apartment Interior",
    category: "Interior",
    location: "Mangalore, KA",
    year: "2024",
    image: "/images/project-3.png",
    gallery: ["/images/project-3.png", "/images/project-1.png"],
    description:
      "A high-rise apartment reimagined with a soft, neutral palette, fluted veneer joinery and warm linear lighting. Every detail — from the marble dining table to the concealed entertainment wall — was custom-designed.",
  },
  {
    id: 4,
    title: "Home Renovation, Udupi",
    category: "Renovation",
    location: "Udupi, KA",
    year: "2023",
    // TODO: Replace with real renovation after-photo
    image: "/images/project-3.png",
    gallery: ["/images/project-3.png", "/images/project-4.png"],
    description:
      "A complete interior overhaul of a 90s family home — opened-up living, upgraded services, modern kitchen and a refreshed material palette. The original layout's character was kept while the experience was brought up to today's standards.",
  },
  {
    id: 5,
    title: "Beachfront Villa, Mangalore",
    category: "Residential",
    location: "Mangalore, KA",
    year: "2022",
    image: "/images/project-1.png",
    gallery: ["/images/project-1.png", "/images/project-2.png"],
    description:
      "A beachfront residence built on a tight coastal plot. Cross-ventilation, weather-resistant materials and elevated living spaces respond to the climate, while the interiors stay quiet, warm and unmistakably Auric.",
  },
  {
    id: 6,
    title: "Retail Showroom, Mumbai",
    category: "Commercial",
    location: "Mumbai, MH",
    year: "2023",
    image: "/images/project-2.png",
    gallery: ["/images/project-2.png", "/images/project-3.png"],
    description:
      "A flagship retail showroom with a sculptural product wall, curated lighting and a hospitality-grade customer journey. The brief was 'gallery, not store' — the result is a calm, premium environment that lets the product speak.",
  },
];

const cardGrid: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const titleWords = ["Our", "Projects"];

const headlineContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProjectsPageContent() {
  const [active, setActive] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((project) => project.category === active),
    [active]
  );

  // Lock body scroll while the modal is open.
  useEffect(() => {
    if (!selected) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [selected]);

  // Close the modal on Escape.
  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      {/* PAGE HERO */}
      <PageHero
        eyebrow="PORTFOLIO"
        heading="Our Projects"
        subtext="Work we're proud of — across Karnataka and India."
        imageSrc="/images/projects-bg.png"
        imageAlt="Aerial view of large-scale residential towers under construction at sunset"
      />

      {/* FILTER + GRID */}
      <section className="bg-ivory">
        <div className="container-px mx-auto max-w-7xl py-12 pb-20 md:py-20 md:pb-24 lg:py-24 lg:pb-28 3xl:max-w-screen-2xl">
          {/* Filter bar — compact centered pill; horizontally scrollable on small phones */}
          <div className="scrollbar-hide -mx-4 overflow-x-auto px-4 md:mx-0 md:overflow-visible md:px-0">
            <div className="mx-auto flex w-max items-center justify-center gap-1 rounded-full border border-mist-grey/60 bg-white p-1 shadow-sm md:p-1.5">
              {FILTERS.map((filter) => {
                const isActive = active === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActive(filter)}
                    className="relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors"
                    aria-pressed={isActive}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="projects-filter-pill"
                        className="absolute inset-0 rounded-full bg-auric-gold"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    ) : null}
                    <span
                      className={`relative z-10 ${
                        isActive
                          ? "text-deep-black"
                          : "text-deep-black/65 hover:text-deep-black"
                      }`}
                    >
                      {filter}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects grid */}
          <motion.ul
            layout
            variants={cardGrid}
            initial="hidden"
            animate="show"
            className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8 xl:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.li
                  key={project.id}
                  layout
                  variants={cardItem}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-auric-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                    aria-label={`Open project: ${project.title}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 text-ivory sm:p-5 md:gap-3 md:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge label={project.category} color="gold" />
                        <span className="text-[10px] uppercase tracking-[0.18em] text-ivory/70 sm:text-xs">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="font-heading text-base font-semibold leading-tight sm:text-lg md:text-xl lg:text-2xl">
                        {project.title}
                      </h3>
                      <p className="flex items-center gap-2 text-xs text-ivory/80 sm:text-sm">
                        <MapPin
                          size={14}
                          className="text-auric-gold"
                          aria-hidden
                        />
                        {project.location}
                      </p>
                    </div>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-sm text-deep-black/60">
              No projects in this category yet — check back soon.
            </p>
          ) : null}
        </div>
      </section>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selected ? (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-stretch justify-center bg-black/80 backdrop-blur-md md:items-center md:p-4 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        onClick={(event) => event.stopPropagation()}
        className="relative grid h-[100dvh] max-h-[100dvh] w-full grid-rows-[auto_1fr] overflow-hidden border border-auric-gold/20 bg-deep-black text-ivory shadow-2xl md:h-auto md:max-h-[92vh] md:max-w-2xl md:rounded-3xl lg:max-w-5xl lg:grid-cols-2 lg:grid-rows-1"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-ivory/25 bg-deep-black/80 text-ivory backdrop-blur transition-colors hover:border-auric-gold hover:text-auric-gold md:right-4 md:top-4"
        >
          <X size={20} />
        </button>

        <div className="relative h-48 w-full overflow-hidden sm:h-56 md:h-72 lg:h-auto lg:aspect-auto lg:min-h-full">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto p-6 sm:gap-5 sm:p-7 md:p-8 lg:gap-6 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge label={project.category} color="gold" />
            <span className="inline-flex items-center gap-1 rounded-full border border-ivory/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-ivory/80">
              <Calendar size={12} aria-hidden />
              {project.year}
            </span>
          </div>

          <h2
            id="project-modal-title"
            className="font-heading text-2xl font-semibold leading-tight sm:text-3xl md:text-3xl lg:text-4xl"
          >
            {project.title}
          </h2>

          <p className="flex items-center gap-2 text-sm text-ivory/75">
            <MapPin size={14} className="text-auric-gold" aria-hidden />
            {project.location}
          </p>

          <p className="text-sm leading-relaxed text-ivory/80 sm:text-base">
            {project.description}
          </p>

          {/* TODO: Replace with real project gallery photos */}
          <div className="mt-1 grid grid-cols-2 gap-2 md:mt-2 md:gap-3">
            {project.gallery.map((src, i) => (
              <div
                key={`${project.id}-gallery-${i}`}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-ivory/10"
              >
                <Image
                  src={src}
                  alt={`${project.title} gallery image ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 45vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
