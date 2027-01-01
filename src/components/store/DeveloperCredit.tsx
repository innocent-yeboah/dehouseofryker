export function DeveloperCredit() {
  return (
    <div className="border-b border-white/10 bg-brand-navy px-4 py-2.5 text-center text-[11px] leading-relaxed text-brand-white sm:py-3 sm:text-xs">
      Powered by{" "}
      <a
        href="https://apexstacksystems.com"
        target="_blank"
        rel="noopener"
        aria-label="ApexStack Systems, website developer"
        className="font-medium text-brand-gold underline decoration-brand-gold/50 underline-offset-2 hover:text-soft-gold hover:decoration-soft-gold"
      >
        ApexStack Systems
      </a>
    </div>
  );
}
