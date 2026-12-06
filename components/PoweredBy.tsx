const URL = "https://www.careerzeta.com";

/** "Powered by CareerZeta" with its mark. Light and dark versions of the mark follow the visitor's colour scheme. */
export default function PoweredBy({ size = "sm", className = "" }: { size?: "sm" | "md"; className?: string }) {
  const h = size === "sm" ? "h-5" : "h-7";
  return (
    <a
      href={URL}
      target="_blank"
      rel="noopener"
      aria-label="Powered by CareerZeta (opens in a new tab)"
      className={`group inline-flex items-center gap-1.5 whitespace-nowrap text-slate-500 hover:text-brand-600 dark:text-slate-400 ${size === "sm" ? "text-[11px]" : "text-sm"} ${className}`}
    >
      <span>Powered by</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/careerzeta-mark.png" alt="" width={56} height={48} className={`${h} w-auto dark:hidden`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/careerzeta-mark-white.png" alt="" width={56} height={48} className={`${h} hidden w-auto dark:block`} />
      <span className="font-semibold text-ink group-hover:text-brand-600 dark:text-slate-100">CareerZeta</span>
    </a>
  );
}
