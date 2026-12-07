import type { Metadata } from "next";
import { Ibarra_Real_Nova, Inter } from "next/font/google";
import "./globals.css";

const serif = Ibarra_Real_Nova({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flower Bunny — Luxury Floral Design",
  description:
    "Flower Bunny is a bespoke floral design studio by Melody Liu, creating extraordinary installations for luxury brands, fashion events, and private commissions.",
  keywords: ["luxury floral design", "floral installations", "brand activations", "fashion shows", "window displays", "Melody Liu"],
  openGraph: {
    title: "Flower Bunny — Luxury Floral Design",
    description: "Bespoke floral installations for luxury brands and extraordinary events.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
