import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/button-link";

export function MarketingHeader() {
  return (
    <header className="border-b border-border/80 bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <ButtonLink
            href="/dashboard"
            variant="ghost"
            className="min-h-11 rounded-xl text-base"
          >
            Open app
          </ButtonLink>
          <ButtonLink href="/detector" className="min-h-11 rounded-xl text-base">
            Check a message
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
