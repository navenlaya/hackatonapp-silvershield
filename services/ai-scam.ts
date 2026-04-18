import type { ScamAnalysisResult } from "@/types/scam";
import { mergeAiEnhancement } from "@/services/scam-analysis";

interface AiPayload {
  summary?: string;
  saferActions?: string[];
  redFlags?: string[];
}

export async function enhanceWithOpenAI(
  base: ScamAnalysisResult,
  originalText: string
): Promise<ScamAnalysisResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return base;
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.3,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You help older adults stay safe online. You receive a scam risk analysis JSON and the original message text.
Return ONLY valid JSON with keys: summary (string, 2-4 short sentences, plain English, no jargon unless you explain it), saferActions (array of 3 short strings), redFlags (array of 3-6 short plain-English bullet strings).
Be conservative and safety-first. Never claim certainty. If unclear, tell the user to verify with a trusted person or official contact.`,
          },
          {
            role: "user",
            content: JSON.stringify({
              originalText: originalText.slice(0, 8000),
              analysis: {
                score: base.score,
                verdict: base.verdict,
                category: base.category,
                redFlags: base.redFlags,
                suspiciousPhrases: base.suspiciousPhrases,
              },
            }),
          },
        ],
      }),
    });

    if (!res.ok) {
      return base;
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return base;

    const parsed = JSON.parse(raw) as AiPayload;
    return mergeAiEnhancement(base, parsed);
  } catch {
    return base;
  }
}
