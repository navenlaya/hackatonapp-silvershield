"use client";

import type { TrustedContact } from "@/types/contacts";
import type { PracticeProgress } from "@/types/scam";
import type { AppSettings } from "@/types/settings";
import type { RecentCheck } from "@/types/scam";
import { DEFAULT_SETTINGS } from "@/types/settings";
import { STORAGE_KEYS } from "@/lib/storage-keys";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota */
  }
}

export function loadSettings(): AppSettings {
  return readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: AppSettings): void {
  writeJson(STORAGE_KEYS.settings, settings);
}

export function loadContacts(): TrustedContact[] {
  return readJson(STORAGE_KEYS.contacts, []);
}

export function saveContacts(contacts: TrustedContact[]): void {
  writeJson(STORAGE_KEYS.contacts, contacts);
}

export function loadRecentChecks(): RecentCheck[] {
  return readJson(STORAGE_KEYS.recentChecks, []);
}

export function saveRecentChecks(checks: RecentCheck[]): void {
  writeJson(STORAGE_KEYS.recentChecks, checks);
}

export function appendRecentCheck(check: RecentCheck): RecentCheck[] {
  const prev = loadRecentChecks();
  const next = [check, ...prev].slice(0, 12);
  saveRecentChecks(next);
  return next;
}

export function loadPracticeProgress(): PracticeProgress {
  return readJson(STORAGE_KEYS.practice, {
    score: 0,
    streak: 0,
    totalAnswered: 0,
    correctCount: 0,
    level: "beginner",
  });
}

export function savePracticeProgress(p: PracticeProgress): void {
  writeJson(STORAGE_KEYS.practice, p);
}

export function getOnboardingDone(): boolean {
  return readJson(STORAGE_KEYS.onboarding, false);
}

export function setOnboardingDone(done: boolean): void {
  writeJson(STORAGE_KEYS.onboarding, done);
}

export function getLastHelpSlug(): string | null {
  return readJson(STORAGE_KEYS.lastHelpSlug, null);
}

export function setLastHelpSlug(slug: string): void {
  writeJson(STORAGE_KEYS.lastHelpSlug, slug);
}
