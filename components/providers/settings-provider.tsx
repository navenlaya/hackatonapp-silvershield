"use client";

import { useCallback, useMemo, useState, useEffect } from "react";
import type { AppSettings } from "@/types/settings";
import { DEFAULT_SETTINGS } from "@/types/settings";
import { loadSettings, saveSettings } from "@/lib/persistence";
import { SettingsContext } from "@/components/providers/settings-context";

export function applyDomSettings(settings: AppSettings): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.textSize = settings.textSize;
  root.dataset.highContrast = settings.highContrast ? "true" : "false";
  root.dataset.reduceMotion = settings.reduceMotion ? "true" : "false";
  root.dataset.simplified = settings.simplifiedLanguage ? "true" : "false";
  if (settings.highContrast) {
    root.classList.add("high-contrast");
  } else {
    root.classList.remove("high-contrast");
  }
  if (settings.reduceMotion) {
    root.classList.add("reduce-motion");
  } else {
    root.classList.remove("reduce-motion");
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettingsState] = useState<AppSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const loaded = loadSettings();
    setSettingsState(loaded);
    applyDomSettings(loaded);
  }, []);

  useEffect(() => {
    applyDomSettings(settings);
  }, [settings]);

  const setSettings = useCallback(
    (next: AppSettings | ((prev: AppSettings) => AppSettings)) => {
      setSettingsState((prev) => {
        const resolved =
          typeof next === "function"
            ? (next as (p: AppSettings) => AppSettings)(prev)
            : next;
        saveSettings(resolved);
        return resolved;
      });
    },
    []
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettingsState((prev) => {
      const resolved = { ...prev, ...patch };
      saveSettings(resolved);
      return resolved;
    });
  }, []);

  const value = useMemo(
    () => ({ settings, setSettings, updateSettings }),
    [settings, setSettings, updateSettings]
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}
