import type {
  ScamAnalysisResult,
  ScamCategory,
  ScamVerdict,
} from "@/types/scam";

const SAFE_HINTS = [
  /thank you for your (order|purchase)/i,
  /your package (has shipped|will arrive)/i,
  /reminder: appointment/i,
  /happy birthday/i,
  /see you (at|on)/i,
];

interface RuleHit {
  id: string;
  points: number;
  phrase?: string;
  category: ScamCategory;
  redFlag: string;
}

function normalizeText(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

function scoreToVerdict(score: number): ScamVerdict {
  if (score <= 32) return "safe";
  if (score <= 58) return "suspicious";
  return "likely_scam";
}

function verdictLabel(verdict: ScamVerdict): string {
  switch (verdict) {
    case "safe":
      return "Looks safe";
    case "suspicious":
      return "Worth a closer look";
    case "likely_scam":
      return "Likely a scam";
    default:
      return "Unclear";
  }
}

function collectRuleHits(text: string): RuleHit[] {
  const lower = text.toLowerCase();
  const hits: RuleHit[] = [];

  const patterns: Omit<RuleHit, "phrase">[] = [
    {
      id: "gift_card",
      points: 22,
      category: "financial_pressure",
      redFlag: "Asks for payment with gift cards or prepaid cards.",
    },
    {
      id: "urgent_pay",
      points: 20,
      category: "financial_pressure",
      redFlag: "Pushes you to pay quickly or says you will lose access.",
    },
    {
      id: "wire_transfer",
      points: 18,
      category: "financial_pressure",
      redFlag: "Mentions wiring money or sending cash in the mail.",
    },
    {
      id: "account_suspend",
      points: 19,
      category: "account_threat",
      redFlag: "Threatens to close or suspend your account if you do not act.",
    },
    {
      id: "verify_click",
      points: 16,
      category: "impersonation",
      redFlag: "Tells you to click a link to verify your account or details.",
    },
    {
      id: "password_panic",
      points: 15,
      category: "account_threat",
      redFlag: "Creates worry about your password or login right away.",
    },
    {
      id: "personal_info",
      points: 17,
      category: "impersonation",
      redFlag: "Asks for your Social Security number, PIN, or full card number by message.",
    },
    {
      id: "bank_impersonation",
      points: 18,
      category: "impersonation",
      redFlag: "Claims to be your bank or a government office in an unusual way.",
    },
    {
      id: "delivery_problem",
      points: 14,
      category: "delivery_shipping",
      redFlag: "Says a delivery failed and you must pay a small fee or click a link.",
    },
    {
      id: "prize_winner",
      points: 16,
      category: "prize_lottery",
      redFlag: "Says you won a prize but need to pay a fee first.",
    },
    {
      id: "grandparent_style",
      points: 20,
      category: "family_emergency",
      redFlag: "Sounds like a family emergency but the details do not match how your family talks.",
    },
    {
      id: "medicare_ss",
      points: 18,
      category: "government_benefits",
      redFlag: "Claims Medicare or Social Security needs your card number by text or email.",
    },
    {
      id: "tech_support",
      points: 15,
      category: "tech_support",
      redFlag: "Says your computer or phone has a virus and asks for remote access or payment.",
    },
    {
      id: "unusual_urgency",
      points: 12,
      category: "generic",
      redFlag: "Uses strong urgency words like “immediately,” “right now,” or “last chance.”",
    },
    {
      id: "poor_quality",
      points: 8,
      category: "generic",
      redFlag: "Has odd spelling, strange greetings, or wording that feels off.",
    },
  ];

  const regexChecks: { rule: Omit<RuleHit, "phrase">; re: RegExp }[] = [
    {
      rule: patterns[0],
      re: /gift\s*card|itunes|google\s*play\s*card|steam\s*wallet/i,
    },
    {
      rule: patterns[1],
      re: /(pay|send)\s*(now|today|immediately|within\s*\d+\s*(hour|minute))/i,
    },
    {
      rule: patterns[2],
      re: /wire\s*transfer|western\s*union|send\s*cash|money\s*gram/i,
    },
    {
      rule: patterns[3],
      re: /account\s*(suspended|locked|closed|will\s*be\s*terminated)/i,
    },
    {
      rule: patterns[4],
      re: /click\s*(this\s*)?(link|here)|verify\s*(your\s*)?(account|identity)/i,
    },
    {
      rule: patterns[5],
      re: /password\s*(expired|compromised|reset\s*now)/i,
    },
    {
      rule: patterns[6],
      re: /ssn|social\s*security\s*number|full\s*card\s*number|pin\s*code/i,
    },
    {
      rule: patterns[7],
      re: /(bank\s*of\s*america|chase|wells\s*fargo|irs|internal\s*revenue)/i,
    },
    {
      rule: patterns[8],
      re: /(package|delivery)\s*(failed|on\s*hold|fee\s*required)/i,
    },
    {
      rule: patterns[9],
      re: /(congratulations|you\s*won|winner)[\s\S]{0,80}(fee|tax|pay)/i,
    },
    {
      rule: patterns[10],
      re: /(grandma|grandpa|it'?s\s*me)[\s\S]{0,40}(jail|lawyer|help\s*me)/i,
    },
    {
      rule: patterns[11],
      re: /medicare|social\s*security|ssa\.gov/i,
    },
    {
      rule: patterns[12],
      re: /microsoft|apple\s*support|virus\s*detected|remote\s*access/i,
    },
    {
      rule: patterns[13],
      re: /(immediately|right\s*now|act\s*now|last\s*chance|urgent)/i,
    },
    {
      rule: patterns[14],
      re: /dear\s*customer|kindly\s*revert|confirm\s*receipt\s*of\s*this\s*mail/i,
    },
  ];

  for (const { rule, re } of regexChecks) {
    const m = text.match(re) ?? lower.match(re);
    if (m) {
      hits.push({ ...rule, phrase: m[0] });
    }
  }

  return hits;
}

function safeHintsReduceRisk(text: string): number {
  let reduction = 0;
  for (const hint of SAFE_HINTS) {
    if (hint.test(text)) reduction += 8;
  }
  return Math.min(reduction, 24);
}

function dominantCategory(hits: RuleHit[]): ScamCategory {
  if (hits.length === 0) return "unknown";
  const counts = new Map<ScamCategory, number>();
  for (const h of hits) {
    counts.set(h.category, (counts.get(h.category) ?? 0) + 1);
  }
  let best: ScamCategory = "generic";
  let max = 0;
  for (const [k, v] of counts) {
    if (v > max) {
      max = v;
      best = k;
    }
  }
  return best;
}

function buildMockExplanation(
  score: number,
  verdict: ScamVerdict,
  hits: RuleHit[],
  simplified: boolean
): { summary: string; saferActions: string[] } {
  const baseActions = [
    "Do not click links or call phone numbers in this message until you verify them.",
    "Look up the company or agency using their official website or a number you already trust.",
    "If you feel rushed, pause. It is okay to wait and ask someone you trust.",
  ];

  if (verdict === "safe") {
    return {
      summary: simplified
        ? "We did not see common warning signs. Still be careful with links and personal details."
        : "We did not spot the common warning signs we look for. That does not guarantee the message is safe—still avoid clicking unknown links and sharing private details.",
      saferActions: [
        "If the message asks for money or personal info, double-check using a trusted contact method.",
        "Keep your software updated and use strong, unique passwords where you can.",
      ],
    };
  }

  const top = hits.slice(0, 3).map((h) => h.redFlag);
  const summaryParts = [
    simplified
      ? "This message shows signs that are often used in scams."
      : "This message shows several patterns that are often used in online scams or unwanted pressure tactics.",
    top.length
      ? `Notable concerns: ${top.join(" ")}`
      : "The wording feels pressured or unusual.",
  ];

  if (verdict === "suspicious") {
    summaryParts.unshift(
      simplified
        ? "We are not sure this is a scam, but it has some warning signs."
        : "We are not certain this is a scam, but it has enough warning signs that we recommend caution."
    );
  } else {
    summaryParts.unshift(
      simplified
        ? "This message looks a lot like common scams."
        : "This message matches several common scam patterns. We cannot be 100% sure, but it is safest to treat it as suspicious."
    );
  }

  return {
    summary: summaryParts.join(" "),
    saferActions: baseActions,
  };
}

export interface AnalyzeOptions {
  simplifiedLanguage?: boolean;
}

export function analyzeMessageText(
  rawInput: string,
  options?: AnalyzeOptions
): ScamAnalysisResult {
  const extractedText = normalizeText(rawInput);
  if (!extractedText) {
    return emptyResult();
  }

  const hits = collectRuleHits(extractedText);
  const rawScore = hits.reduce((sum, h) => sum + h.points, 0);
  const adjusted = Math.max(
    0,
    Math.min(100, rawScore - safeHintsReduceRisk(extractedText))
  );
  const score = extractedText.length < 12 ? Math.min(adjusted, 45) : adjusted;

  const verdict = scoreToVerdict(score);
  const category = dominantCategory(hits);
  const { summary, saferActions } = buildMockExplanation(
    score,
    verdict,
    hits,
    options?.simplifiedLanguage ?? false
  );

  const redFlags = hits.map((h) => h.redFlag);
  const suspiciousPhrases = hits
    .map((h) => h.phrase)
    .filter(Boolean) as string[];

  const uniquePhrases = [...new Set(suspiciousPhrases)].slice(0, 8);

  const confidence = Math.min(
    0.92,
    0.45 + hits.length * 0.08 + Math.min(extractedText.length / 800, 0.15)
  );

  return {
    score,
    verdict,
    summary,
    redFlags: redFlags.length ? redFlags : ["No strong scam patterns detected."],
    suspiciousPhrases: uniquePhrases.length ? uniquePhrases : [],
    saferActions,
    extractedText,
    confidence,
    category,
    verdictLabel: verdictLabel(verdict),
  };
}

function emptyResult(): ScamAnalysisResult {
  return {
    score: 0,
    verdict: "safe",
    summary:
      "We did not find any text to review. Try pasting a message or uploading a clear screenshot.",
    redFlags: [],
    suspiciousPhrases: [],
    saferActions: [
      "Paste the full message or upload an image with readable text.",
    ],
    extractedText: "",
    confidence: 0.2,
    category: "unknown",
    verdictLabel: "Add text to begin",
  };
}

export function mergeAiEnhancement(
  base: ScamAnalysisResult,
  ai: {
    summary?: string;
    saferActions?: string[];
    redFlags?: string[];
  }
): ScamAnalysisResult {
  return {
    ...base,
    summary: ai.summary?.trim() || base.summary,
    saferActions: ai.saferActions?.length ? ai.saferActions : base.saferActions,
    redFlags: ai.redFlags?.length ? ai.redFlags : base.redFlags,
  };
}
