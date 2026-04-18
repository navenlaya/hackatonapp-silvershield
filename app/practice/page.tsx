"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { PracticeQuestionCard } from "@/components/practice/practice-question-card";
import {
  itemsForLevel,
  type PracticeLevel,
  type PracticeItem,
} from "@/data/practice-dataset";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { loadPracticeProgress, savePracticeProgress } from "@/lib/persistence";
import type { PracticeProgress } from "@/types/scam";
import { Trophy, Flame } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function pointsForItem(item: PracticeItem, correct: boolean): number {
  if (!correct) return 0;
  if (item.verdict === "likely_scam") return 15;
  if (item.verdict === "suspicious") return 12;
  return 10;
}

export default function PracticePage() {
  const [level, setLevel] = useState<PracticeLevel>("beginner");
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState<PracticeProgress>({
    score: 0,
    streak: 0,
    totalAnswered: 0,
    correctCount: 0,
    level: "beginner",
  });
  const [history, setHistory] = useState<{ n: number; streak: number }[]>([]);

  const pool = useMemo(() => itemsForLevel(level), [level]);

  useEffect(() => {
    setIndex(0);
  }, [level]);

  useEffect(() => {
    const p = loadPracticeProgress();
    setProgress(p);
    setLevel(p.level);
  }, []);

  function setLevelAndSave(next: PracticeLevel) {
    setLevel(next);
    setProgress((prev) => {
      const n = { ...prev, level: next };
      savePracticeProgress(n);
      return n;
    });
    setIndex(0);
  }

  const item: PracticeItem | undefined = pool[index % pool.length];

  const persist = useCallback((next: PracticeProgress) => {
    setProgress(next);
    savePracticeProgress({
      ...next,
      lastPlayedAt: new Date().toISOString(),
    });
  }, []);

  const chartData = useMemo(() => {
    return history.map((h, i) => ({ try: i + 1, streak: h.streak }));
  }, [history]);

  function onAnswer(correct: boolean) {
    if (!item) return;
    const pts = pointsForItem(item, correct);
    const nextStreak = correct ? progress.streak + 1 : 0;
    const next: PracticeProgress = {
      ...progress,
      score: progress.score + pts,
      streak: nextStreak,
      totalAnswered: progress.totalAnswered + 1,
      correctCount: progress.correctCount + (correct ? 1 : 0),
      level,
    };
    persist(next);
    setHistory((h) => [...h, { n: next.totalAnswered, streak: nextStreak }]);
    setIndex((i) => i + 1);
  }

  const readAloud = useMemo(() => {
    return `Scam practice. Level ${level}. Your score is ${progress.score} points. Streak ${progress.streak}.`;
  }, [level, progress.score, progress.streak]);

  return (
    <AppShell pageTitle="Practice spotting scams" readAloudText={readAloud}>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={level === "beginner" ? "default" : "outline"}
              className="min-h-12 rounded-xl"
              onClick={() => setLevelAndSave("beginner")}
            >
              Beginner
            </Button>
            <Button
              type="button"
              variant={level === "intermediate" ? "default" : "outline"}
              className="min-h-12 rounded-xl"
              onClick={() => setLevelAndSave("intermediate")}
            >
              Intermediate
            </Button>
          </div>

          {item ? (
            <PracticeQuestionCard
              key={`${item.id}-${index}`}
              item={item}
              onAnswer={onAnswer}
            />
          ) : (
            <p>No questions for this level.</p>
          )}

          <Button
            type="button"
            variant="secondary"
            className="min-h-12 rounded-xl"
            onClick={() => setIndex((i) => i + 1)}
          >
            Skip to next question
          </Button>
        </div>

        <div className="space-y-4">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Trophy className="h-6 w-6 text-primary" aria-hidden />
                Your progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
              <p className="flex items-center justify-between">
                <span>Score</span>
                <Badge className="text-base">{progress.score}</Badge>
              </p>
              <p className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-orange-500" aria-hidden />
                  Streak
                </span>
                <Badge variant="secondary" className="text-base">
                  {progress.streak}
                </Badge>
              </p>
              <p>
                Correct: {progress.correctCount} / {progress.totalAnswered || 0}
              </p>
              <p className="text-sm text-muted-foreground">
                Saved on this device only. Take your time—there is no timer.
              </p>
            </CardContent>
          </Card>

          {chartData.length > 1 ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Streak over recent tries</CardTitle>
              </CardHeader>
              <CardContent className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="try" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="streak"
                      stroke="oklch(0.48 0.11 230)"
                      strokeWidth={2}
                      dot
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
