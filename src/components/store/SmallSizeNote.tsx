import { SMALL_SIZE_NOTE, smallSizeWhatsappUrl } from "@/data/ryker-catalog";

export function SmallSizeNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-brand-navy/75 ${className}`.trim()}>
      <a
        href={smallSizeWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-brand-gold-ink underline underline-offset-2 hover:text-brand-navy"
      >
        {SMALL_SIZE_NOTE}
      </a>
    </p>
  );
}
