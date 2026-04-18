"use client";

import { Card, CardContent } from "@/components/ui/card";

export function StepGuideCard({
  index,
  text,
  examplePlaceholder,
}: {
  index: number;
  text: string;
  examplePlaceholder?: string;
}) {
  return (
    <Card className="overflow-hidden border-primary/15 shadow-md">
      <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-start">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-semibold text-primary-foreground"
          aria-hidden
        >
          {index}
        </div>
        <div className="flex-1 space-y-3">
          <p className="text-lg leading-relaxed">{text}</p>
          {examplePlaceholder ? (
            <div
              className="rounded-xl border border-dashed border-muted-foreground/40 bg-muted/40 p-6 text-center text-sm text-muted-foreground"
              role="img"
              aria-label="Placeholder for future illustration"
            >
              {examplePlaceholder}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
