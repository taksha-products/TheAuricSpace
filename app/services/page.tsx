import type { Metadata } from "next";
import ServicesPageContent from "./ServicesPageContent";

export const metadata: Metadata = {
  title: "Construction, Architecture & Interior Design Services",
  description:
    "Full-service construction company in Mangalore, India. Residential & commercial construction, interior design, renovation, architecture and landscaping — delivered with precision and care across Karnataka, Mumbai, Bengaluru and beyond.",
  keywords: [
    "construction company Mangalore",
    "interior design Karnataka",
    "residential construction India",
    "commercial construction",
    "architecture and planning",
    "renovation and remodelling",
    "landscaping",
    "The Auric Space",
  ],
  openGraph: {
    title: "Construction, Architecture & Interior Design Services",
    description:
      "Six focused practices under one roof — architecture, construction, interiors and everything in between.",
    type: "website",
  },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
