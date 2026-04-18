export const SAFETY_TIPS: string[] = [
  "If someone rushes you, that is a sign to slow down. Real offices usually give you time.",
  "When in doubt, call the company using the phone number on your statement—not the number in the message.",
  "Nobody real will ask you to pay with gift cards. That is almost always a scam.",
  "Your bank will not text you for your full password or PIN. Hang up and call the bank directly.",
  "If a message has mistakes or odd greetings, be extra careful before you click anything.",
  "A package delivery message that asks for money you did not expect is often fake.",
  "If a “family member” texts from a new number asking for money, call someone you trust to check.",
  "Government agencies like Social Security will not threaten you over text or demand gift cards.",
  "If a prize sounds too good to be true, pause. Real prizes rarely ask for fees up front.",
  "It is okay to say “I will call you back” and then verify using a trusted source.",
];

export function getTipOfTheDay(): string {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const diff = Date.now() - start.getTime();
  const day = Math.floor(diff / (1000 * 60 * 60 * 24));
  return SAFETY_TIPS[day % SAFETY_TIPS.length];
}
