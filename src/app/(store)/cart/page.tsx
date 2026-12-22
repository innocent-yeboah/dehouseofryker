import { CartView } from "@/components/store/CartView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Ryker Scent cart and order on WhatsApp.",
  alternates: {
    canonical: "/cart",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return <CartView />;
}
