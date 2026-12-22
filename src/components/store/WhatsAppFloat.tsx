"use client";

import { MessageIcon } from "@/components/store/icons";
import { brand, whatsappOrderUrl } from "@/data/ryker-catalog";
import { usePathname } from "next/navigation";

const href = whatsappOrderUrl(`Hello ${brand.name} — I'd like help with an order.`);

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname === "/cart" || pathname.startsWith("/product/")) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${brand.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-sm bg-[#0E7A3D] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
    >
      <MessageIcon className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
