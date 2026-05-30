import type { Metadata } from "next";
import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: {
    absolute:
      "Contact The Auric Space | Premium Construction & Interior Design",
  },
  description:
    "Get in touch with The Auric Space — premium construction and interior design from Mangalore, Karnataka, serving clients across India. Send us your project brief and we'll be in touch within 24 hours.",
  keywords: [
    "contact The Auric Space",
    "construction company Mangalore contact",
    "interior design enquiry Karnataka",
    "premium construction India",
    "Canara Bank Car Street Mangalore",
  ],
  openGraph: {
    title: "Contact The Auric Space",
    description:
      "Tell us about your project — we'll be in touch within 24 hours.",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
