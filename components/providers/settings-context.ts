"use client";

import { createContext } from "react";
import type { AppSettings } from "@/types/settings";

export interface SettingsContextValue {
  settings: AppSettings;
  setSettings: (
    next: AppSettings | ((prev: AppSettings) => AppSettings)
  ) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
}

export const SettingsContext = createContext<SettingsContextValue | null>(null);
