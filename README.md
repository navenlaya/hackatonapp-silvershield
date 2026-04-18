# SilverShield

SilverShield is a **senior-friendly web app** that helps older adults use technology with confidence: check suspicious messages, learn everyday skills in plain language, practice spotting scams, and loop in trusted family or caregivers when something feels off.

## Why it matters

Scammers often use urgency, fake authority, and confusing links. Many older adults want clear, respectful guidance—not fear-based dashboards. SilverShield focuses on **large text**, **simple words**, **calm layout**, and **local privacy** (your preferences and history stay on this device in the demo).

## Features

- **Landing page** with clear value proposition and gentle motion
- **Home dashboard** with quick actions, safety tip of the day, practice progress, and recent checks
- **Scam checker** — paste text or **upload a screenshot**; text is read with **Tesseract.js** in the browser, then analyzed
- **Rule-based + optional AI** — pattern scoring with conservative wording; if `OPENAI_API_KEY` is set, explanations can be enhanced via OpenAI
- **Guided help** — step cards, simpler steps toggle, placeholders for future illustrations, read-aloud
- **Practice mode** — beginner/intermediate examples, streaks, score, local persistence
- **Trusted contacts** — save contacts locally; **demo send** and `mailto:` handoff
- **Accessibility settings** — text size, high contrast, reduce motion, simplified language, sound toggle, caregiver mode scaffold
- **Onboarding** on first visit
- **Emergency / help sheet** with 911 guidance and FTC reporting link

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui (Base UI primitives)
- Framer Motion (respects reduce motion)
- Lucide icons
- React Hook Form + Zod
- Recharts (dashboard/practice)
- Tesseract.js (client-side OCR)
- Web Speech API for read-aloud where supported

## Node.js version

**Next.js 16 needs Node.js 20.9.0 or newer.** If `npm run dev` says your Node version is too old (for example 18.x), upgrade first.

- **nvm (recommended):** With [nvm](https://github.com/nvm-sh/nvm) installed, run `nvm install` once in this folder (see `.nvmrc` → Node **22**).
- **Integrated terminals (Cursor, VS Code, etc.):** Some shells never load `nvm`, so `nvm: command not found` is common. This project’s npm scripts (`dev`, `build`, `start`) run through `scripts/with-node.sh`, which **sources nvm for you** and switches Node via `.nvmrc`. Use `npm run dev` as usual—no need to type `nvm use` first.
- If nvm still fails, open a **new terminal** or run:  
  `export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"`
- **Check:** `node -v` should print `v20.x`, `v22.x`, or newer.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Optional API keys

Create `.env.local` in the project root:

```bash
OPENAI_API_KEY=sk-...
# Optional — defaults to gpt-4o-mini
OPENAI_MODEL=gpt-4o-mini
```

If no key is present, the app uses **deterministic rule scoring** and **built-in plain-English explanations**. The demo remains fully usable.

## Demo walkthrough

1. **First visit** — complete the onboarding modal (text size, read-aloud default).
2. **Landing** — review the hero and tap **Check a message** or **Open app**.
3. **Dashboard** — open **Check a message**, **Guided help**, or **Practice**.
4. **Scam checker** — paste an example or upload a screenshot with readable text → **Analyze safely**. Review score, verdict, highlights, and actions. Try **Hear result aloud** and **Send to trusted contact** (demo confirmation + optional email).
5. **Guided help** — type a question or use a preset; toggle **Simpler version** and **Read steps aloud**.
6. **Practice** — answer Safe / Suspicious / Likely a scam; watch streak and chart update.
7. **Trusted contacts** — add a contact (saved in `localStorage`); set a default.
8. **Settings** — change text size and contrast; confirm the UI updates immediately.

## Accessibility considerations

- Semantic landmarks (`main`, `nav`, headings)
- Large tap targets (minimum ~44px) on primary actions
- Skip link to main content
- High contrast mode and reduced motion respected via `html` classes and dataset flags
- Color is paired with text labels and icons (risk meter, verdict badges)
- Read-aloud uses the browser **Web Speech API** when available; gracefully hidden if unsupported
- OCR runs **in the browser**; images are not uploaded to SilverShield servers for text extraction

## Data & privacy (MVP)

- Settings, contacts, recent checks, and practice stats persist in **`localStorage`** on this browser only.
- **Analyze** sends message text to the **same origin** `/api/analyze` route (for optional OpenAI enhancement). OCR text never hits the server unless you analyze that combined text.

## Future improvements

- Server-side OCR for larger images or PDFs
- Authenticated backup sync for trusted contacts (opt-in)
- Additional languages (UI scaffold uses `language: "en"`)
- Deeper illustration assets for guided help
- Push notification opt-in for weekly safety tips

## Project structure

- `app/` — routes and layout
- `components/` — UI, shell, modals, feature cards
- `data/` — seeded tips, practice items, guides
- `hooks/` — settings and motion helpers
- `lib/` — persistence keys, speech helpers
- `services/` — scam analysis, OCR, guided help matching, optional OpenAI
- `types/` — shared TypeScript models

---

Built for hackathon demonstration. Not a substitute for professional security, legal, or medical advice.
