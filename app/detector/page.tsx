"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Loader2,
  Volume2,
  Share2,
  GraduationCap,
  ScanLine,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/button-link";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadDropzone } from "@/components/upload-dropzone";
import { AnalysisResultCard } from "@/components/analysis/analysis-result-card";
import type { ScamAnalysisResult } from "@/types/scam";
import { appendRecentCheck, loadContacts } from "@/lib/persistence";
import { extractTextFromImageFile } from "@/services/ocr";
import { EXAMPLE_SCAM_TEXTS, EXAMPLE_SAFE_TEXTS } from "@/data/seed-examples";
import { speakText, stopSpeech } from "@/lib/speech";
import { ShareTrustedModal } from "@/components/share-trusted-modal";
import { useSettings } from "@/hooks/use-settings";
import { EmptyState } from "@/components/empty-state";
import type { TrustedContact } from "@/types/contacts";
import { DEMO_CONTACTS } from "@/data/demo-contacts";

export default function DetectorPage() {
  const { settings } = useSettings();
  const [text, setText] = useState("");
  const [ocrBusy, setOcrBusy] = useState(false);
  const [analyzeBusy, setAnalyzeBusy] = useState(false);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [contacts, setContacts] = useState<TrustedContact[]>([]);

  const combinedPreview = useMemo(() => text.trim(), [text]);

  const refreshContacts = useCallback(() => {
    const list = loadContacts();
    setContacts(list.length ? list : DEMO_CONTACTS);
  }, []);

  useEffect(() => {
    refreshContacts();
  }, [refreshContacts]);

  async function runAnalyze() {
    setError(null);
    setAnalyzeBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: combinedPreview,
          simplifiedLanguage: settings.simplifiedLanguage,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          typeof err.error === "string" ? err.error : "Analysis failed."
        );
      }
      const data = (await res.json()) as ScamAnalysisResult;
      setResult(data);
      if (data.extractedText.trim()) {
        appendRecentCheck({
          id:
            typeof crypto !== "undefined" && crypto.randomUUID
              ? crypto.randomUUID()
              : String(Date.now()),
          createdAt: new Date().toISOString(),
          preview: data.extractedText.slice(0, 120),
          verdict: data.verdict,
          score: data.score,
        });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setAnalyzeBusy(false);
    }
  }

  async function onFile(file: File) {
    setOcrBusy(true);
    setError(null);
    try {
      const extracted = await extractTextFromImageFile(file);
      setText((prev) => {
        const base = prev.trim();
        return base ? `${base}\n\n${extracted}` : extracted;
      });
    } catch {
      setError("We could not read that image. Try a clearer photo or paste the text.");
    } finally {
      setOcrBusy(false);
    }
  }

  const readAloudResult = result
    ? `${result.verdictLabel}. Score ${result.score} out of 100. ${result.summary}`
    : "";

  return (
    <AppShell
      pageTitle="Check a message"
      readAloudText={
        result
          ? readAloudResult
          : "Paste a suspicious message or upload a screenshot. Tap analyze safely when you are ready."
      }
    >
      <div className="space-y-8">
        <Card className="border-primary/15 shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Analyze safely</CardTitle>
            <p className="text-base text-muted-foreground">
              We give careful estimates—not guarantees. When something feels off, verify
              with someone you trust.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="msg" className="text-base">
                Paste email or text
              </Label>
              <Textarea
                id="msg"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste the full message here…"
                className="min-h-[180px] resize-y text-base leading-relaxed"
              />
            </div>

            <div className="space-y-2">
              <p className="text-base font-medium">Or upload a screenshot</p>
              <UploadDropzone onFile={onFile} disabled={ocrBusy || analyzeBusy} />
              {ocrBusy ? (
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  Reading text from your image…
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="w-full text-sm font-medium text-muted-foreground">
                Try an example:
              </span>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 rounded-xl"
                onClick={() => setText(EXAMPLE_SCAM_TEXTS.fakeBank)}
              >
                Fake bank alert
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 rounded-xl"
                onClick={() => setText(EXAMPLE_SCAM_TEXTS.fakeDelivery)}
              >
                Delivery fee scam
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 rounded-xl"
                onClick={() => setText(EXAMPLE_SCAM_TEXTS.grandparent)}
              >
                Family emergency style
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-11 rounded-xl"
                onClick={() => setText(EXAMPLE_SAFE_TEXTS.friend)}
              >
                Normal message
              </Button>
            </div>

            {error ? (
              <p className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-destructive">
                {error}
              </p>
            ) : null}

            <Button
              type="button"
              size="lg"
              className="min-h-14 w-full rounded-2xl text-lg sm:w-auto"
              onClick={runAnalyze}
              disabled={analyzeBusy || !combinedPreview}
            >
              {analyzeBusy ? (
                <>
                  <Loader2 className="mr-2 h-6 w-6 animate-spin" aria-hidden />
                  Analyzing…
                </>
              ) : (
                "Analyze safely"
              )}
            </Button>
          </CardContent>
        </Card>

        {analyzeBusy && !result ? (
          <Card className="animate-pulse border-dashed">
            <CardContent className="py-16 text-center text-lg text-muted-foreground">
              Checking patterns and wording…
            </CardContent>
          </Card>
        ) : null}

        {result && !analyzeBusy ? (
          <div className="space-y-6">
            <AnalysisResultCard
              result={result}
              simplified={settings.simplifiedLanguage}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                type="button"
                size="lg"
                variant="secondary"
                className="min-h-12 rounded-xl"
                onClick={() => {
                  stopSpeech();
                  speakText(readAloudResult);
                }}
              >
                <Volume2 className="mr-2 h-5 w-5" aria-hidden />
                Hear result aloud
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="min-h-12 rounded-xl"
                onClick={() => {
                  refreshContacts();
                  setShareOpen(true);
                }}
              >
                <Share2 className="mr-2 h-5 w-5" aria-hidden />
                Send to trusted contact
              </Button>
              <ButtonLink
                href="/practice"
                size="lg"
                variant="outline"
                className="min-h-12 rounded-xl"
              >
                <GraduationCap className="mr-2 h-5 w-5" aria-hidden />
                Practice with similar scams
              </ButtonLink>
            </div>
          </div>
        ) : null}

        {!result && !analyzeBusy && !text.trim() ? (
          <EmptyState
            icon={ScanLine}
            title="Your results will appear here"
            description="Paste or upload a message, then tap Analyze safely. We never ask you to pay to use this demo."
          />
        ) : null}
        {!result && !analyzeBusy && text.trim() ? (
          <Card className="border-dashed bg-muted/30">
            <CardContent className="py-8 text-center text-lg text-muted-foreground">
              When you are ready, tap <strong className="text-foreground">Analyze safely</strong>{" "}
              above.
            </CardContent>
          </Card>
        ) : null}
      </div>

      {result ? (
        <ShareTrustedModal
          open={shareOpen}
          onOpenChange={setShareOpen}
          contacts={contacts}
          result={result}
          messagePreview={combinedPreview}
        />
      ) : null}
    </AppShell>
  );
}
