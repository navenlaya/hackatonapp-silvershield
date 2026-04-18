import type { ScamVerdict } from "@/types/scam";

export type PracticeLevel = "beginner" | "intermediate";

export interface PracticeItem {
  id: string;
  level: PracticeLevel;
  message: string;
  verdict: ScamVerdict;
  explanation: string;
  clues: string[];
}

export const PRACTICE_ITEMS: PracticeItem[] = [
  {
    id: "p1",
    level: "beginner",
    message:
      "Hi Mom, it’s me. I got a new phone. Can you send $500 in gift cards for my books? Need it today.",
    verdict: "likely_scam",
    explanation:
      "This sounds like a family emergency scam. A new number plus gift cards and urgency is a common trick.",
    clues: ["Gift cards", "Urgent money", "New phone story"],
  },
  {
    id: "p2",
    level: "beginner",
    message:
      "Your package could not be delivered. Pay $2.99 here to reschedule: http://fake-link.example",
    verdict: "likely_scam",
    explanation:
      "Small surprise fees and strange links are common in delivery scams.",
    clues: ["Unexpected fee", "Link to unknown site"],
  },
  {
    id: "p3",
    level: "beginner",
    message:
      "Reminder: Your dentist appointment is Tuesday at 2:15 PM. Reply YES to confirm.",
    verdict: "safe",
    explanation:
      "This looks like a normal appointment reminder without asking for money or passwords.",
    clues: ["Specific time", "No payment request"],
  },
  {
    id: "p4",
    level: "beginner",
    message:
      "IRS: Your tax refund is on hold. Click now to verify your SSN and bank login.",
    verdict: "likely_scam",
    explanation:
      "The IRS does not ask for your full Social Security number or bank login by text.",
    clues: ["Government name + urgent link", "Asks for sensitive info"],
  },
  {
    id: "p5",
    level: "beginner",
    message:
      "Grandma, I’m in trouble—please don’t tell Dad. I need you to wire money for a lawyer right now.",
    verdict: "likely_scam",
    explanation:
      "Scammers often pretend to be a grandchild and ask for secrecy and fast money.",
    clues: ["Secrecy", "Wire money", "Emergency"],
  },
  {
    id: "p6",
    level: "beginner",
    message:
      "Thanks for lunch today! I had a great time catching up. Drive safe.",
    verdict: "safe",
    explanation: "A friendly note with no links or payment requests is usually fine.",
    clues: ["Personal tone", "No requests"],
  },
  {
    id: "p7",
    level: "intermediate",
    message:
      "We noticed unusual sign-in activity. If this was not you, reset your password here within 1 hour.",
    verdict: "suspicious",
    explanation:
      "Some real companies send alerts like this, but it is also a common fake. Verify using the official app or website—not this link.",
    clues: ["Time pressure", "Password reset link"],
  },
  {
    id: "p8",
    level: "intermediate",
    message:
      "Medicare: Your new card is ready. Text us your Medicare number to activate today.",
    verdict: "likely_scam",
    explanation:
      "Medicare will not ask you to text your card number to activate anything.",
    clues: ["Asks for Medicare number by text"],
  },
  {
    id: "p9",
    level: "intermediate",
    message:
      "Your Netflix payment failed. Update billing within 24 hours or your account will be closed.",
    verdict: "suspicious",
    explanation:
      "This could be real or fake. Open Netflix using an app you installed from the official store—not the link in the message.",
    clues: ["Threat to close account", "Payment problem"],
  },
  {
    id: "p10",
    level: "intermediate",
    message:
      "Congratulations! You won a $500 gift card. Pay a $4.99 processing fee to claim your prize.",
    verdict: "likely_scam",
    explanation:
      "Real sweepstakes rarely ask you to pay a fee to get a prize.",
    clues: ["Prize + fee", "Too good to be true"],
  },
  {
    id: "p11",
    level: "intermediate",
    message:
      "Microsoft Security Alert: Viruses detected. Call this toll-free number now so we can remove them.",
    verdict: "likely_scam",
    explanation:
      "Tech companies do not send pop-up warnings asking you to call a random number for payment.",
    clues: ["Scary tech words", "Call now"],
  },
  {
    id: "p12",
    level: "beginner",
    message:
      "Bank of America alert: Confirm your login at bofa-secure-login.example to avoid suspension.",
    verdict: "likely_scam",
    explanation:
      "The web address does not look like the bank’s real site. Go to the bank using a trusted method.",
    clues: ["Odd web address", "Suspension threat"],
  },
];

export function itemsForLevel(level: PracticeLevel): PracticeItem[] {
  return PRACTICE_ITEMS.filter((i) => i.level === level);
}
