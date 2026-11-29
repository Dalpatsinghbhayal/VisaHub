
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Navbar from "./components/Navbar";
// import "./components/Navbar.css";
// import "./globals.css";
// import "./components/HeroSection.css";
import "./styles/components.css";
// import "./components/PopularDestinations.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VisaHub | Visa & Travel Services",
  description: "Your trusted partner for visa and travel services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
