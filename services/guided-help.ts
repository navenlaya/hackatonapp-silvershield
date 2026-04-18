import { HELP_GUIDES, type HelpGuide } from "@/data/help-guides";

function scoreGuide(g: HelpGuide, q: string): number {
  const hay = `${g.title} ${g.summary} ${g.slug}`.toLowerCase();
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  let s = 0;
  for (const w of words) {
    if (hay.includes(w)) s += 1;
  }
  if (q.includes("photo") || q.includes("picture") || q.includes("image")) {
    if (g.slug === "send-photo") s += 4;
  }
  if (q.includes("zoom") || q.includes("video") || q.includes("call")) {
    if (g.slug === "zoom-meeting") s += 4;
  }
  if (q.includes("wi-fi") || q.includes("wifi") || q.includes("internet")) {
    if (g.slug === "wifi") s += 4;
  }
  if (q.includes("scam") || q.includes("fake") || q.includes("website")) {
    if (g.slug === "spot-scam-site") s += 3;
  }
  if (q.includes("text") || q.includes("message")) {
    if (g.slug === "text-basics") s += 2;
  }
  if (q.includes("ai") || q.includes("chatgpt")) {
    if (g.slug === "ai-safely") s += 4;
  }
  return s;
}

export function pickGuideForQuestion(query: string): HelpGuide {
  const q = query.trim();
  if (!q) return HELP_GUIDES[0];
  let best = HELP_GUIDES[0];
  let bestScore = -1;
  for (const g of HELP_GUIDES) {
    const sc = scoreGuide(g, q);
    if (sc > bestScore) {
      bestScore = sc;
      best = g;
    }
  }
  return best;
}

export function introForQuery(query: string, simplified: boolean): string {
  const q = query.trim();
  if (!q) {
    return simplified
      ? "Ask a question below or tap a quick topic."
      : "Type a question below or choose a quick topic. We will break the answer into gentle steps.";
  }
  return simplified
    ? "Here is a simple guide based on your question."
    : "Here is a step-by-step guide based on your question. If it does not match exactly, try rephrasing or pick a topic below.";
}
