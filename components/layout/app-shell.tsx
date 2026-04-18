import { MainNav } from "@/components/layout/main-nav";
import { ReadAloudButton } from "@/components/read-aloud-button";
import { AccessibilityToolbar } from "@/components/accessibility-toolbar";

export function AppShell({
  children,
  pageTitle,
  readAloudText,
  showReadAloud = true,
}: {
  children: React.ReactNode;
  pageTitle?: string;
  readAloudText?: string;
  showReadAloud?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[var(--ss-sky)]/40 to-background">
      <MainNav />
      <main
        id="main-content"
        className="relative mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6"
        tabIndex={-1}
      >
        {pageTitle ? (
          <h1 className="mb-8 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {pageTitle}
          </h1>
        ) : null}
        {children}
      </main>
      <AccessibilityToolbar />
      {showReadAloud && readAloudText ? (
        <ReadAloudButton text={readAloudText} label="Read this page aloud" />
      ) : null}
    </div>
  );
}
