"use client";

import { motion } from "framer-motion";
import {
  Shield,
  ScanLine,
  BookOpen,
  HeartHandshake,
  Sparkles,
  Quote,
} from "lucide-react";
import { MarketingHeader } from "@/components/marketing-header";
import { ButtonLink } from "@/components/button-link";
import { FeatureCard } from "@/components/feature-card";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[var(--ss-sky)]/50 via-background to-background">
      <MarketingHeader />
      <main id="main-content">
        <section className="relative overflow-hidden px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2 text-sm font-medium text-primary shadow-sm">
                <Sparkles className="h-4 w-4" aria-hidden />
                Safe digital guide for real life
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-[3.25rem]">
                Technology help that feels calm, clear, and respectful.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                SilverShield helps you check suspicious messages, learn everyday tech
                skills, and stay connected—with large text, gentle guidance, and no
                rush.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href="/detector"
                  size="lg"
                  className="min-h-14 rounded-2xl px-8 text-lg shadow-md"
                >
                  Check a message
                </ButtonLink>
                <ButtonLink
                  href="/practice"
                  size="lg"
                  variant="secondary"
                  className="min-h-14 rounded-2xl px-8 text-lg"
                >
                  Learn safely
                </ButtonLink>
                <ButtonLink
                  href="/help"
                  size="lg"
                  variant="outline"
                  className="min-h-14 rounded-2xl px-8 text-lg"
                >
                  Get guided help
                </ButtonLink>
              </div>
              <p className="text-sm text-muted-foreground">
                No account needed for this demo. Your preferences stay on this device.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative rounded-3xl border border-primary/15 bg-card p-8 shadow-xl"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Shield className="h-8 w-8" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-medium text-primary">Peace of mind</p>
                  <p className="mt-2 text-lg font-semibold leading-snug">
                    “I finally have a place that explains things without making me feel
                    silly.”
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    — Pat, community center member
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-3 rounded-2xl bg-muted/60 p-4 text-base">
                <p className="font-medium text-foreground">Today’s gentle reminder</p>
                <p className="text-muted-foreground">
                  If someone rushes you, that is your cue to slow down and verify with a
                  trusted source.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-card/50 px-4 py-16 md:px-6">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Built around how you actually use technology
              </h2>
              <p className="text-lg text-muted-foreground">
                Fewer buttons, clearer words, and room to breathe—so you can focus on
                what matters.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <FeatureCard
                icon={ScanLine}
                title="Check messages safely"
                description="Paste a text or upload a screenshot. We highlight warning signs in plain language—never scary jargon."
              />
              <FeatureCard
                icon={BookOpen}
                title="Guided help, step by step"
                description="Learn how to send a photo, join a video call, or connect to Wi-Fi with large cards and optional read-aloud."
              />
              <FeatureCard
                icon={HeartHandshake}
                title="Trusted contacts"
                description="Save people you trust and share a clear summary when you want a second opinion."
              />
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-center text-3xl font-semibold md:text-4xl">
              Voices from families
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  q: "My mom uses SilverShield before she clicks links. The big text and calm tone help her feel in control.",
                  a: "Jordan, family caregiver",
                },
                {
                  q: "Practice mode turned scary texts into something I could study without pressure.",
                  a: "Elena, retired teacher",
                },
              ].map((t) => (
                <blockquote
                  key={t.a}
                  className="flex flex-col gap-4 rounded-3xl border bg-card p-8 shadow-sm"
                >
                  <Quote className="h-8 w-8 text-primary/70" aria-hidden />
                  <p className="text-lg leading-relaxed text-foreground">{t.q}</p>
                  <footer className="text-sm font-medium text-muted-foreground">
                    — {t.a}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-primary/5 px-4 py-16 md:px-6">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Ready when you are
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Start with a message check, explore a short lesson, or adjust text size in
              Settings anytime.
            </p>
            <ButtonLink
              href="/dashboard"
              size="lg"
              className="min-h-14 rounded-2xl px-10 text-lg"
            >
              Open your SilverShield home
            </ButtonLink>
          </div>
        </section>
      </main>
      <footer className="border-t bg-card py-10 text-center text-sm text-muted-foreground">
        <p>SilverShield is a demonstration app for learning—not professional legal or security advice.</p>
      </footer>
    </div>
  );
}
