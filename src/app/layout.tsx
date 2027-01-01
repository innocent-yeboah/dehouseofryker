import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { brand, catalogFromPriceGhs, formatGhs } from "@/data/ryker-catalog";
import { publicSiteOrigin, resolveSiteUrl, socialProfiles } from "@/lib/site";
import "./globals.css";

const fromPrice = formatGhs(catalogFromPriceGhs());

const shareImage = {
  url: "/images/ryker/og-share.jpg",
  width: 1200,
  height: 630,
  alt: "Ryker Scent Bulk Fragrance Oil",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: {
    default: "Ryker Scent | Fragrance Oils in Accra",
    template: "%s · Ryker Scent",
  },
  description:
    "Ryker Scent fragrance oils in Accra, Ghana. Order 1L, 500ml, 250ml, 100ml, 50ml, 30ml, and 20ml sizes on WhatsApp.",
  applicationName: "Ryker Scent",
  openGraph: {
    title: "Ryker Scent",
    description:
      `Undiluted fragrance oils, perfume sprays, and mixed fragrance oil packs in Accra, from ${fromPrice}. Order on WhatsApp.`,
    type: "website",
    locale: "en_GH",
    siteName: "Ryker Scent",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryker Scent",
    description:
      `Undiluted fragrance oils, perfume sprays, and mixed fragrance oil packs in Accra, from ${fromPrice}. Order on WhatsApp.`,
    images: [shareImage.url],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  url: publicSiteOrigin(),
  sameAs: socialProfiles.map((profile) => profile.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
