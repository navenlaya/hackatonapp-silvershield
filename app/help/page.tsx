"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { StepGuideCard } from "@/components/help/step-guide-card";
import { HELP_GUIDES } from "@/data/help-guides";
import { pickGuideForQuestion, introForQuery } from "@/services/guided-help";
import { useSettings } from "@/hooks/use-settings";
import { speakText, stopSpeech } from "@/lib/speech";
import { Volume2, Square, ImageIcon } from "lucide-react";
import { setLastHelpSlug } from "@/lib/persistence";

const schema = z.object({
  question: z.string().max(2000, "Please keep it a bit shorter."),
});

type FormValues = z.infer<typeof schema>;

const presets = [
  { slug: "send-photo", label: "Send a photo" },
  { slug: "text-basics", label: "Use text messages" },
  { slug: "zoom-meeting", label: "Join video call" },
  { slug: "wifi", label: "Connect to Wi-Fi" },
  { slug: "spot-scam-site", label: "Spot a scam website" },
  { slug: "ai-safely", label: "Use AI safely" },
] as const;

export default function HelpPage() {
  const { settings, updateSettings } = useSettings();
  const [simpler, setSimpler] = useState(false);
  const [showPictures, setShowPictures] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const lastStepsRef = useRef("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { question: "" },
  });

  // eslint-disable-next-line react-hooks/incompatible-library -- live preview from RHF watch
  const q = form.watch("question");
  const guide = pickGuideForQuestion(q);
  const steps = simpler ? guide.simpleSteps : guide.steps;

  useEffect(() => {
    setLastHelpSlug(guide.slug);
  }, [guide.slug]);

  const readAloudPage = `Guided help. ${guide.title}. ${steps.join(" ")}`;

  function playSteps() {
    const text = `${guide.title}. ${steps.join(" ")}`;
    lastStepsRef.current = text;
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speakText(text, {
      onEnd: () => setSpeaking(false),
    });
  }

  return (
    <AppShell pageTitle="Guided help" readAloudText={readAloudPage}>
      <div className="space-y-8">
        <Card className="border-primary/15 shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl">What do you want to do?</CardTitle>
            <p className="text-base text-muted-foreground">
              Ask in your own words. We will suggest clear steps you can follow at your
              own pace.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <form
              className="space-y-3"
              onSubmit={form.handleSubmit(() => {
                /* live update — no submit action */
              })}
            >
              <Label htmlFor="q" className="text-base">
                Your question
              </Label>
              <Textarea
                id="q"
                {...form.register("question")}
                placeholder='Example: "How do I send a photo in a text message?"'
                className="min-h-[120px] text-base"
              />
              {form.formState.errors.question ? (
                <p className="text-sm text-destructive">
                  {form.formState.errors.question.message}
                </p>
              ) : null}
            </form>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <Button
                  key={p.slug}
                  type="button"
                  variant="secondary"
                  className="min-h-11 rounded-xl"
                  onClick={() => {
                    const g = HELP_GUIDES.find((x) => x.slug === p.slug);
                    form.setValue(
                      "question",
                      g?.title ?? p.label
                    );
                  }}
                >
                  {p.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <Switch
                id="simpler"
                checked={simpler}
                onCheckedChange={setSimpler}
                aria-label="Simpler version"
              />
              <Label htmlFor="simpler" className="text-base">
                Simpler version
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="pics"
                checked={showPictures}
                onCheckedChange={setShowPictures}
                aria-label="Show picture placeholders"
              />
              <Label htmlFor="pics" className="text-base">
                Show picture placeholders
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="read"
                checked={settings.readAloudDefault}
                onCheckedChange={(v) => updateSettings({ readAloudDefault: v })}
                aria-label="Prefer read aloud for guides"
              />
              <Label htmlFor="read" className="text-base">
                Read aloud by default
              </Label>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            className="min-h-12 rounded-xl"
            onClick={playSteps}
          >
            {speaking ? (
              <>
                <Square className="mr-2 h-5 w-5" aria-hidden />
                Stop reading
              </>
            ) : (
              <>
                <Volume2 className="mr-2 h-5 w-5" aria-hidden />
                Read steps aloud
              </>
            )}
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">{guide.title}</h2>
            <p className="mt-2 text-lg text-muted-foreground">{guide.summary}</p>
            <p className="mt-3 text-base leading-relaxed">
              {introForQuery(q, settings.simplifiedLanguage)}
            </p>
          </div>
          <ol className="space-y-4">
            {steps.map((step, i) => (
              <li key={`${guide.slug}-${i}`}>
                <StepGuideCard
                  index={i + 1}
                  text={step}
                  examplePlaceholder={
                    showPictures ? guide.examplePlaceholder : undefined
                  }
                />
              </li>
            ))}
          </ol>
          <Card className="bg-muted/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <ImageIcon className="h-6 w-6 text-primary" aria-hidden />
                Extra tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed">
                {guide.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
