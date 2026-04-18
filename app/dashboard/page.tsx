"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ScanLine,
  BookOpen,
  Users,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { ButtonLink } from "@/components/button-link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTipOfTheDay } from "@/data/safety-tips";
import { loadRecentChecks, loadPracticeProgress } from "@/lib/persistence";
import type { RecentCheck } from "@/types/scam";
import type { PracticeProgress } from "@/types/scam";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RTooltip,
} from "recharts";

function verdictBadge(v: RecentCheck["verdict"]) {
  if (v === "likely_scam") return "Likely scam";
  if (v === "suspicious") return "Suspicious";
  return "Safe";
}

export default function DashboardPage() {
  const [recent, setRecent] = useState<RecentCheck[]>([]);
  const [practice, setPractice] = useState<PracticeProgress | null>(null);

  useEffect(() => {
    setRecent(loadRecentChecks());
    setPractice(loadPracticeProgress());
  }, []);

  const tip = useMemo(() => getTipOfTheDay(), []);

  const chartData = useMemo(() => {
    if (!practice) return [];
    const other = Math.max(0, practice.totalAnswered - practice.correctCount);
    return [
      { name: "Correct", value: practice.correctCount },
      { name: "Other answers", value: other },
    ];
  }, [practice]);

  const readAloud = useMemo(() => {
    return `SilverShield home. Tip of the day: ${tip}. You have ${recent.length} recent checks saved on this device.`;
  }, [tip, recent.length]);

  return (
    <AppShell pageTitle="Home" readAloudText={readAloud}>
      <div className="space-y-10">
        <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5 shadow-md">
          <CardHeader>
            <h2 className="text-3xl font-semibold">
              Hello — we are glad you are here
            </h2>
            <p className="text-lg text-muted-foreground">
              Pick one calm next step. You can always come back later.
            </p>
          </CardHeader>
        </Card>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-md transition-transform hover:-translate-y-0.5">
            <CardHeader>
              <ScanLine className="h-10 w-10 text-primary" aria-hidden />
              <CardTitle className="text-xl">Check if this is a scam</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Paste a message or upload a screenshot. We read the text and explain what
                to watch for.
              </p>
              <ButtonLink
                href="/detector"
                className="min-h-12 w-full rounded-xl text-base"
              >
                Start a check <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
              </ButtonLink>
            </CardContent>
          </Card>

          <Card className="shadow-md transition-transform hover:-translate-y-0.5">
            <CardHeader>
              <BookOpen className="h-10 w-10 text-primary" aria-hidden />
              <CardTitle className="text-xl">Learn a tech skill</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Short guides for photos, Wi-Fi, video calls, and staying safe online.
              </p>
              <ButtonLink
                href="/help"
                variant="secondary"
                className="min-h-12 w-full rounded-xl text-base"
              >
                Open guided help
              </ButtonLink>
            </CardContent>
          </Card>

          <Card className="shadow-md transition-transform hover:-translate-y-0.5">
            <CardHeader>
              <Users className="h-10 w-10 text-primary" aria-hidden />
              <CardTitle className="text-xl">Ask a trusted contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Keep family or friends on file and share clear summaries when you need
                help deciding.
              </p>
              <ButtonLink
                href="/contacts"
                variant="outline"
                className="min-h-12 w-full rounded-xl text-base"
              >
                Manage contacts
              </ButtonLink>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Safety tip of the day</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{tip}</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Practice progress</CardTitle>
              {practice ? (
                <Badge variant="secondary" className="text-sm">
                  {practice.level} level
                </Badge>
              ) : null}
            </CardHeader>
            <CardContent className="space-y-4">
              {practice && practice.totalAnswered > 0 ? (
                <>
                  <div className="flex flex-wrap gap-4 text-base">
                    <span className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" aria-hidden />
                      Streak: {practice.streak}
                    </span>
                    <span>Score: {practice.score}</span>
                    <span>
                      Correct: {practice.correctCount}/{practice.totalAnswered}
                    </span>
                  </div>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ left: 8, right: 16 }}
                      >
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="name" width={100} tickLine={false} />
                        <RTooltip />
                        <Bar dataKey="value" fill="oklch(0.48 0.11 230)" radius={[0, 8, 8, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground">
                  Try a few practice questions to build confidence. Your progress saves on
                  this device.
                </p>
              )}
              <ButtonLink
                href="/practice"
                variant="outline"
                className="min-h-12 rounded-xl"
              >
                Open practice mode
              </ButtonLink>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Recent activity</CardTitle>
            <p className="text-muted-foreground">
              Stored only on this device so you can review what you checked before.
            </p>
          </CardHeader>
          <CardContent>
            {recent.length === 0 ? (
              <p className="text-lg text-muted-foreground">
                No checks yet. When you analyze a message, a short summary will appear
                here.
              </p>
            ) : (
              <ul className="space-y-3">
                {recent.map((r) => (
                  <li
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/40 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium line-clamp-2">{r.preview}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(r.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <Badge>{verdictBadge(r.verdict)}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
