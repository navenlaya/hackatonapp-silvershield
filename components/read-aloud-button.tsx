"use client";

import { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { speakText, stopSpeech, isSpeechSupported } from "@/lib/speech";
import { toast } from "sonner";

export function ReadAloudButton({
  text,
  label = "Read aloud",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (!isSpeechSupported()) {
    return null;
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 ${className ?? ""}`}
    >
      <Button
        type="button"
        size="lg"
        className="min-h-12 rounded-2xl px-5 shadow-lg"
        onClick={() => {
          if (playing) {
            stopSpeech();
            setPlaying(false);
            return;
          }
          if (!text.trim()) {
            toast.message("Nothing to read yet.");
            return;
          }
          setPlaying(true);
          speakText(text, {
            onEnd: () => setPlaying(false),
          });
        }}
        aria-pressed={playing}
        aria-label={playing ? "Stop reading" : label}
      >
        {playing ? (
          <>
            <Square className="mr-2 h-5 w-5" aria-hidden />
            Stop
          </>
        ) : (
          <>
            <Volume2 className="mr-2 h-5 w-5" aria-hidden />
            {label}
          </>
        )}
      </Button>
    </div>
  );
}
