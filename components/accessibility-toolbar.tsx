import Link from "next/link";
import { Accessibility } from "lucide-react";

/** Quick link to display settings — keeps accessibility controls one tap away. */
export function AccessibilityToolbar() {
  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-40 md:bottom-8 md:left-8">
      <Link
        href="/settings"
        className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-2xl border border-primary/30 bg-card px-4 py-3 text-base font-medium text-primary shadow-lg ring-1 ring-primary/10 transition hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label="Open accessibility and text settings"
      >
        <Accessibility className="h-5 w-5 shrink-0" aria-hidden />
        <span className="hidden sm:inline">Text &amp; display</span>
      </Link>
    </div>
  );
}
