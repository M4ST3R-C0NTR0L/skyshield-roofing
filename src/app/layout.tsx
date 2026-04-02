import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SkyShield Roofing Co. | Premium Roofing in Miami, FL",
  description: "Miami's most trusted roofing contractor. 25+ years experience, lifetime warranties, and 24/7 emergency service. Get your free estimate today.",
  keywords: ["roofing", "Miami", "roof repair", "roof installation", "storm damage", "commercial roofing"],
  openGraph: {
    title: "SkyShield Roofing Co. | Premium Roofing in Miami, FL",
    description: "Protection Above. Excellence Below. Licensed, insured, and committed to quality.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body className="antialiased min-h-screen">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
