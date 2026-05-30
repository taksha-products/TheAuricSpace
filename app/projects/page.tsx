import type { Metadata } from "next";
import ProjectsPageContent from "./ProjectsPageContent";

export const metadata: Metadata = {
  title: {
    absolute:
      "Our Projects | Premium Construction & Interior Design Portfolio",
  },
  description:
    "Explore featured residential, commercial, interior design and renovation projects by The Auric Space — premium construction work across Mangalore, Bengaluru, Mumbai, and Karnataka, India.",
  keywords: [
    "construction projects Mangalore",
    "luxury villa Karnataka",
    "commercial construction India",
    "interior design portfolio",
    "renovation projects",
    "The Auric Space portfolio",
  ],
  openGraph: {
    title: "Our Projects | The Auric Space",
    description:
      "Featured residential, commercial and interior design projects across Karnataka and India.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
