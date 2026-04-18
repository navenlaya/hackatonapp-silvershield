import { NextResponse } from "next/server";
import { analyzeMessageText } from "@/services/scam-analysis";
import { enhanceWithOpenAI } from "@/services/ai-scam";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = typeof body.text === "string" ? body.text : "";
    const simplifiedLanguage = Boolean(body.simplifiedLanguage);

    const base = analyzeMessageText(text, { simplifiedLanguage });
    const enhanced = await enhanceWithOpenAI(base, text);

    return NextResponse.json(enhanced);
  } catch {
    return NextResponse.json(
      { error: "Could not analyze this message. Please try again." },
      { status: 400 }
    );
  }
}
