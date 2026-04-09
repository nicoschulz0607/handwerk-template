import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BUSINESS } from "@/lib/constants";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS.name} | ${BUSINESS.city}`,
  description: `${BUSINESS.name} — ${BUSINESS.claim} Professionelle Malerarbeiten, Innenraumgestaltung, Außenanstrich und mehr. Jetzt kostenloses Angebot anfragen.`,
  keywords: [
    "Maler",
    "Malerbetrieb",
    BUSINESS.city,
    "Innenraumgestaltung",
    "Außenanstrich",
    "Renovierung",
    "Meisterbetrieb",
  ],
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: `${BUSINESS.name} | ${BUSINESS.city}`,
    description: `${BUSINESS.claim} Professionelles Handwerk seit ${BUSINESS.since}.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={dmSans.variable}>
      <body>
        <Navbar />
        <main style={{ paddingTop: "68px" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
