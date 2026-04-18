export type TextSize = "medium" | "large" | "extra_large";

export interface AppSettings {
  textSize: TextSize;
  highContrast: boolean;
  reduceMotion: boolean;
  readAloudDefault: boolean;
  simplifiedLanguage: boolean;
  soundFeedback: boolean;
  caregiverMode: boolean;
  /** Scaffold for future i18n */
  language: "en";
}

export const DEFAULT_SETTINGS: AppSettings = {
  textSize: "large",
  highContrast: false,
  reduceMotion: false,
  readAloudDefault: false,
  simplifiedLanguage: false,
  soundFeedback: true,
  caregiverMode: false,
  language: "en",
};
