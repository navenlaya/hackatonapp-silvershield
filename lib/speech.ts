"use client";

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeech(): void {
  if (typeof window === "undefined" || !isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(
  text: string,
  options?: { rate?: number; pitch?: number; onEnd?: () => void }
): void {
  if (!isSpeechSupported() || !text.trim()) return;
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = options?.rate ?? 0.95;
  u.pitch = options?.pitch ?? 1;
  u.onend = () => {
    options?.onEnd?.();
  };
  window.speechSynthesis.speak(u);
}

export function pauseSpeech(): void {
  if (isSpeechSupported() && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeech(): void {
  if (isSpeechSupported() && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}
