"use client";

import { useState } from "react";
import type { PracticeItem } from "@/data/practice-dataset";
import type { ScamVerdict } from "@/types/scam";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const choices: { key: ScamVerdict; label: string }[] = [
  { key: "safe", label: "Safe" },
  { key: "suspicious", label: "Suspicious" },
  { key: "likely_scam", label: "Likely a scam" },
];

export function PracticeQuestionCard({
  item,
  onAnswer,
  disabled,
}: {
  item: PracticeItem;
  onAnswer: (correct: boolean) => void;
  disabled?: boolean;
}) {
  const [picked, setPicked] = useState<ScamVerdict | null>(null);
  const revealed = picked !== null;
  const correct = picked === item.verdict;

  return (
    <Card className="shadow-md">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{item.level}</Badge>
        </div>
        <CardTitle className="text-xl leading-snug">Read this message</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <blockquote className="rounded-2xl border bg-muted/50 p-5 text-lg leading-relaxed">
          {item.message}
        </blockquote>
        <div
          className="flex flex-wrap gap-3"
          role="group"
          aria-label="Choose how this message feels"
        >
          {choices.map((c) => (
            <Button
              key={c.key}
              type="button"
              size="lg"
              variant={picked === c.key ? "default" : "outline"}
              className="min-h-12 min-w-[44px] flex-1 rounded-xl text-base sm:flex-none"
              disabled={disabled || revealed}
              onClick={() => {
                if (revealed) return;
                setPicked(c.key);
                onAnswer(c.key === item.verdict);
              }}
            >
              {c.label}
            </Button>
          ))}
        </div>
        {revealed ? (
          <div
            className="space-y-3 rounded-2xl border border-primary/20 bg-primary/5 p-5"
            role="status"
          >
            <p className="text-lg font-semibold">
              {correct ? "Nice work — you matched our guide." : "Good try — here is what we suggest."}
            </p>
            <p className="text-base leading-relaxed">
              <span className="font-medium">Answer we use: </span>
              {choices.find((x) => x.key === item.verdict)?.label}
            </p>
            <p className="text-base leading-relaxed">{item.explanation}</p>
            <div>
              <p className="mb-1 font-medium">Clues to look for</p>
              <ul className="list-disc space-y-1 pl-5">
                {item.clues.map((cl) => (
                  <li key={cl}>{cl}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
