"use client";

import { AlertTriangle, CheckCircle2, HelpCircle } from "lucide-react";
import type { ScamVerdict } from "@/types/scam";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function RiskMeter({
  score,
  verdict,
  confidence,
}: {
  score: number;
  verdict: ScamVerdict;
  confidence: number;
}) {
  const pct = Math.min(100, Math.max(0, score));
  const Icon =
    verdict === "likely_scam"
      ? AlertTriangle
      : verdict === "suspicious"
        ? HelpCircle
        : CheckCircle2;
  const label =
    verdict === "likely_scam"
      ? "Higher concern"
      : verdict === "suspicious"
        ? "Mixed signals"
        : "Lower concern";

  return (
    <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Risk score</p>
          <p className="text-4xl font-semibold tabular-nums">{pct}</p>
          <p className="text-sm text-muted-foreground">out of 100 (higher means more concern)</p>
        </div>
        <div
          className={cn(
            "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium",
            verdict === "likely_scam" && "bg-destructive/15 text-destructive",
            verdict === "suspicious" && "bg-amber-500/15 text-amber-800 dark:text-amber-200",
            verdict === "safe" && "bg-emerald-600/15 text-emerald-800 dark:text-emerald-200"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
          <span>{label}</span>
        </div>
      </div>
      <div>
        <Progress value={pct} className="h-4" aria-label={`Risk score ${pct} percent`} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>How sure we are: {Math.round(confidence * 100)}%</span>
        <span className="text-xs">
          Scores are estimates. When unsure, ask someone you trust.
        </span>
      </div>
    </div>
  );
}
