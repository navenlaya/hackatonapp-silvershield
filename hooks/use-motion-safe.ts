"use client";

import { useContext } from "react";
import { SettingsContext } from "@/components/providers/settings-context";

export function useMotionSafe(): boolean {
  const ctx = useContext(SettingsContext);
  return !ctx?.settings.reduceMotion;
}
