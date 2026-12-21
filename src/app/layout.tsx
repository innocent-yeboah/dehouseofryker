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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ryker Scent",
    template: "%s · Ryker Scent",
  },
  description:
    "Ryker Scent fragrance oils from Accra, Ghana. Order 1L, 500ml, 250ml, 100ml, 50ml, 30ml, and 20ml sizes on WhatsApp.",
  applicationName: "Ryker Scent",
  openGraph: {
    title: "Ryker Scent",
    description:
      "Undiluted fragrance oils, perfume sprays, and roll-on packs from Accra. Order on WhatsApp.",
    type: "website",
    locale: "en_GH",
    siteName: "Ryker Scent",
    images: [
      {
        url: "/images/ryker/glass-gold-cap-oil.jpg",
        width: 1312,
        height: 1199,
        alt: "Ryker Scent signature glass fragrance oil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryker Scent",
    description:
      "Undiluted fragrance oils, perfume sprays, and roll-on packs from Accra. Order on WhatsApp.",
    images: ["/images/ryker/glass-gold-cap-oil.jpg"],
  },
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
