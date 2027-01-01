import Link from "next/link";

/**
 * Brand lockup — barbell mark on the brand-red tile + wordmark + subtitle.
 * The mark is the canonical Bashgino logo (32×32 grid).
 */
export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="flex min-h-[44px] items-center gap-2.5 group shrink-0"
      aria-label="صفحه اصلی باشگینو"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 32 32"
        className="w-10 h-10 shrink-0 transition-transform group-hover:scale-[1.04]"
        role="img"
        aria-label="باشگینو"
      >
        <rect width="32" height="32" rx="9" fill="#B91C1C" />
        <path
          d="M9 11v10M23 11v10M5.5 13.5v5M26.5 13.5v5M9 16h14"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="flex flex-col">
        <span className="text-lg font-extrabold tracking-tight text-ink leading-none">
          باشگینو
        </span>
        <span className="text-[11px] font-medium text-muted mt-0.5 hidden sm:inline">
          فضای کاری مربی و باشگاه
        </span>
      </div>
    </Link>
  );
}
