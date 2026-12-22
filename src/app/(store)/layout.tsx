import { Footer } from "@/components/store/Footer";
import { Header } from "@/components/store/Header";
import { WhatsAppFloat } from "@/components/store/WhatsAppFloat";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="min-h-[70vh] outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
