import { STOREFRONT_LIMITED_TO_FRAGRANCE } from "@/lib/public-shelf";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "De House of Ryker",
    template: "%s · De House of Ryker",
  },
  description: STOREFRONT_LIMITED_TO_FRAGRANCE
    ? "Accra perfume house. Perfumes, perfume oils, and attars — ready stock for Ghana pickup and delivery."
    : "Accra perfume house. Fragrance, skincare, and wellness — ready stock for Ghana pickup and delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>{children}</body>
    </html>
  );
}
