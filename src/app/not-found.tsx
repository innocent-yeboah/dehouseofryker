import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-lp flex min-h-screen max-w-xl flex-col justify-center py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">Ryker Scent</p>
      <h1 className="section-heading mt-3">This page is not on the storefront</h1>
      <p className="mt-3 text-sm text-brand-navy/70">Return home to shop fragrance oils from Accra.</p>
      <Link href="/" className="btn-primary mt-6 w-fit">
        Back to Ryker Scent
      </Link>
    </main>
  );
}
