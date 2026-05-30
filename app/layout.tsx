import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import PageTransition from "@/components/effects/PageTransition";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theauricspace.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Auric Space | Premium Construction Company Mangalore",
    template: "%s | The Auric Space",
  },
  description:
    "The Auric Space is a premium construction, architecture and interior design company based in Mangalore, Karnataka, serving clients Pan India.",
  keywords: [
    "construction company Mangalore",
    "interior design Mangalore",
    "builders Karnataka",
    "residential construction Mangalore",
    "commercial construction Karnataka",
    "The Auric Space",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.theauricspace.com",
    siteName: "The Auric Space",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Auric Space — Premium Construction & Interior Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="bg-ivory text-deep-black font-sans antialiased">
        <Navbar />
        <main id="main" className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#0A0A0A",
              color: "#F5F5F3",
              border: "1px solid #C89B2B",
            },
          }}
        />
      </body>
    </html>
  );
}
