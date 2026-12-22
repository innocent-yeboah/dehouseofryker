import { CartView } from "@/components/store/CartView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Ryker Scent cart and order on WhatsApp.",
};

export default function CartPage() {
  return <CartView />;
}
