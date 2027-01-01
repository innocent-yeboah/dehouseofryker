import type { NextConfig } from "next";

/**
 * Next.js still emits inline bootstrap scripts and styles, so script-src and
 * style-src allow 'unsafe-inline'. A nonce would make the browser ignore
 * 'unsafe-inline' and break those scripts. Nothing here is loaded from a
 * third-party host: images and fonts are same-origin. tel: and WhatsApp links
 * are navigations, so this policy does not set navigate-to.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      { source: "/product/bulk-aluminum-large", destination: "/product/bulk-fragrance-oil-1", permanent: true },
      { source: "/product/bulk-fragrance-oil-large", destination: "/product/bulk-fragrance-oil-1", permanent: true },
      { source: "/product/bulk-aluminum-tall", destination: "/product/bulk-fragrance-oil-2", permanent: true },
      { source: "/product/bulk-fragrance-oil-tall", destination: "/product/bulk-fragrance-oil-2", permanent: true },
      { source: "/product/signature-glass-oil", destination: "/product/bulk-fragrance-oil-3", permanent: true },
      { source: "/product/bulk-fragrance-oil-glass", destination: "/product/bulk-fragrance-oil-3", permanent: true },
      { source: "/product/perfume-spray-clear", destination: "/product/bulk-fragrance-oil-4", permanent: true },
      { source: "/product/perfume-spray-golden", destination: "/product/bulk-fragrance-oil-5", permanent: true },
      { source: "/product/roll-on-pack-12", destination: "/product/mixed-fragrance-oil-pack", permanent: true },
      { source: "/product/roll-on-bulk-bags", destination: "/product/mixed-fragrance-oil-mini", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
