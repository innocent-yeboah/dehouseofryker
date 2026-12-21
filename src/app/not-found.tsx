import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4">
      <p className="text-xs uppercase tracking-[0.2em] text-deep-gold">Ryker Scent</p>
      <h1 className="mt-3 font-serif text-4xl text-ink">This page is not on the storefront</h1>
      <p className="mt-3 text-sm text-muted">Return home to choose a size and order on WhatsApp.</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-5 text-sm text-white">
        Back to Ryker Scent
      </Link>
    </main>
  );
}
