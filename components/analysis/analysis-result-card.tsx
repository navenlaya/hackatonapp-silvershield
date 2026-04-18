"use client";

import type { ScamAnalysisResult } from "@/types/scam";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskMeter } from "@/components/analysis/risk-meter";
import { RedFlagList } from "@/components/analysis/red-flag-list";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function highlightPhrases(text: string, phrases: string[]): React.ReactNode {
  if (!phrases.length) return text;
  const lower = text.toLowerCase();
  const found = phrases
    .map((p) => ({ p, i: lower.indexOf(p.toLowerCase()) }))
    .filter((x) => x.i >= 0)
    .sort((a, b) => a.i - b.i);
  if (!found.length) return text;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  found.forEach(({ p, i }, idx) => {
    if (i < cursor) return;
    if (i > cursor) {
      parts.push(text.slice(cursor, i));
    }
    parts.push(
      <mark
        key={`${idx}-${i}`}
        className="rounded bg-amber-200/80 px-0.5 text-foreground dark:bg-amber-400/40"
      >
        {text.slice(i, i + p.length)}
      </mark>
    );
    cursor = i + p.length;
  });
  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }
  return <>{parts}</>;
}

export function AnalysisResultCard({
  result,
  simplified,
}: {
  result: ScamAnalysisResult;
  simplified?: boolean;
}) {
  return (
    <div className="space-y-6">
      <RiskMeter
        score={result.score}
        verdict={result.verdict}
        confidence={result.confidence}
      />

      <Card className="border-primary/20 shadow-md">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="text-base">{result.verdictLabel}</Badge>
            <Badge variant="outline" className="text-sm">
              Category: {result.category.replace(/_/g, " ")}
            </Badge>
          </div>
          <CardTitle className="text-2xl leading-snug">
            {simplified ? "Short summary" : "What we think"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-base leading-relaxed">
          <p>{result.summary}</p>
          <Separator />
          <RedFlagList items={result.redFlags} />
          {result.suspiciousPhrases.length > 0 && result.extractedText ? (
            <>
              <Separator />
              <div>
                <h3 className="mb-2 text-lg font-semibold">Your message (highlights)</h3>
                <p className="whitespace-pre-wrap rounded-xl bg-muted/50 p-4 text-base">
                  {highlightPhrases(result.extractedText, result.suspiciousPhrases)}
                </p>
              </div>
            </>
          ) : null}
          <Separator />
          <div>
            <h3 className="mb-2 text-lg font-semibold">Safer next steps</h3>
            <ol className="list-decimal space-y-2 pl-5">
              {result.saferActions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
