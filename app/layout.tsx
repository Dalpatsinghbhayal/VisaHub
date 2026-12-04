import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import "./styles/layout.css";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import HideOnAuth from "./components/common/HideOnAuth"; // NEW: hides Navbar/Footer on /login etc.
import { SITE_URL } from "./lib/routes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VisaHub | Visa & Travel Services",
    template: "%s | VisaHub",
  },
  description: "Your trusted partner for visa and travel services.",
  openGraph: {
    type: "website",
    siteName: "VisaHub",
    title: "VisaHub | Visa & Travel Services",
    description: "Your trusted partner for visa and travel services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* NEW: Navbar and Footer are hidden on auth pages (login, register...) */}
        <HideOnAuth>
          <Navbar />
        </HideOnAuth>
        {children}
        <HideOnAuth>
          <Footer />
        </HideOnAuth>
      </body>
    </html>
  );
}