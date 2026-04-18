/** Sample texts for demos and quick try — not real organizations */
export const EXAMPLE_SCAM_TEXTS = {
  fakeBank:
    "Chase Security: Unusual login detected. Verify now or your account will be suspended within 2 hours: http://chase-verify.example",
  fakeDelivery:
    "USPS: Your package is on hold due to an unpaid $1.20 fee. Pay now to release delivery: http://track-fake.example",
  fakeMedicare:
    "Medicare: Your benefits may stop unless you confirm your Medicare number by text today. Reply with your number.",
  fakeSSA:
    "Social Security Administration: Your SSN has suspicious activity. Call 1-800-FAKE-SSA immediately to avoid arrest.",
  grandparent:
    "Grandma it’s me don’t tell mom I’m in jail I need bail sent by gift cards call this number now",
  prize:
    "Congratulations! You won $1,000! Pay a small processing fee with gift cards to receive your winnings today.",
} as const;

export const EXAMPLE_SAFE_TEXTS = {
  friend:
    "Are we still on for coffee Saturday at 10? I can pick you up if the weather looks bad.",
  pharmacy:
    "Your prescription is ready for pickup at Main Street Pharmacy. Reply STOP to opt out of reminders.",
} as const;
