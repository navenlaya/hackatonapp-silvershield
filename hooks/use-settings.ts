"use client";

import { useContext } from "react";
import { SettingsContext } from "@/components/providers/settings-context";
import type { SettingsContextValue } from "@/components/providers/settings-context";

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return ctx;
}
