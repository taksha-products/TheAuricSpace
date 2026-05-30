import type { Metadata } from "next";
import AboutPageContent from "./AboutPageContent";

export const metadata: Metadata = {
  title: {
    absolute:
      "About The Auric Space | Premium Construction Company in Mangalore",
  },
  description:
    "Learn about The Auric Space — a trusted construction and interior design company based in Mangalore, Karnataka, serving clients across India.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
