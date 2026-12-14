import type { Metadata } from "next";
import {
  Manrope,
  Playfair_Display,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { SITE_URL } from "@/data/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: "Qudus Adebola Lawal | Software Engineer",

  description:
    "Software engineer building thoughtful digital experiences across frontend engineering, backend integration and applied AI, with a focus on accessibility, reliability and secure development.",

  applicationName: "Qudus Lawal Portfolio",

  authors: [
    {
      name: "Qudus Adebola Lawal",
      url: SITE_URL,
    },
  ],

  creator: "Qudus Adebola Lawal",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Qudus Adebola Lawal | Software Engineer",

    description:
      "I build software for a world beyond the screen. Explore my work, technical capabilities and approach to software engineering.",

    url: SITE_URL,

    siteName: "Qudus Lawal Portfolio",

    locale: "en_GB",

    type: "website",
  },

  twitter: {
    card: "summary",

    title: "Qudus Adebola Lawal | Software Engineer",

    description:
      "Exploring the intersection of software engineering, human experiences and applied AI.",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfairDisplay.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="flex min-h-full flex-col"
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar />
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
