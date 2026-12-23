import Link from "next/link";

/** Text wordmark. Replace it here when an official logo file is available. */
export function Logo() {
  return (
    <Link
      href="/"
      aria-label="Lifesound Productions, home"
      className="flex min-h-11 items-center gap-3"
    >
      <svg viewBox="0 0 28 28" aria-hidden="true" className="size-7 fill-copper">
        <rect x="1" y="11" width="4" height="6" />
        <rect x="8.3" y="5" width="4" height="18" />
        <rect x="15.6" y="1" width="4" height="26" />
        <rect x="22.9" y="9" width="4" height="10" />
      </svg>
      <span className="font-heading text-xl font-bold tracking-tight">Lifesound</span>
    </Link>
  );
}
