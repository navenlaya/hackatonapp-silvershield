export type ScamVerdict = "safe" | "suspicious" | "likely_scam";

export type ScamCategory =
  | "financial_pressure"
  | "impersonation"
  | "account_threat"
  | "delivery_shipping"
  | "tech_support"
  | "family_emergency"
  | "government_benefits"
  | "prize_lottery"
  | "generic"
  | "unknown";

export interface ScamAnalysisResult {
  score: number;
  verdict: ScamVerdict;
  summary: string;
  redFlags: string[];
  suspiciousPhrases: string[];
  saferActions: string[];
  extractedText: string;
  confidence: number;
  category: ScamCategory;
  /** Short label for UI badges */
  verdictLabel: string;
}

export interface RecentCheck {
  id: string;
  createdAt: string;
  preview: string;
  verdict: ScamVerdict;
  score: number;
}

export interface PracticeProgress {
  score: number;
  streak: number;
  totalAnswered: number;
  correctCount: number;
  level: "beginner" | "intermediate";
  lastPlayedAt?: string;
}
