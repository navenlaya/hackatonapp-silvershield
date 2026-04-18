export interface HelpGuide {
  slug: string;
  title: string;
  summary: string;
  steps: string[];
  simpleSteps: string[];
  tips: string[];
  examplePlaceholder: string;
}

export const HELP_GUIDES: HelpGuide[] = [
  {
    slug: "send-photo",
    title: "Send a photo in a text message",
    summary: "Send a picture to someone using your phone’s Messages app.",
    steps: [
      "Open your Messages app and start a conversation with the person you want to send to.",
      "Tap the camera or photo icon near where you type your message.",
      "Choose an existing photo from your library, or take a new picture.",
      "Check the preview, then tap Send.",
    ],
    simpleSteps: [
      "Open Messages.",
      "Pick the person.",
      "Tap the photo button.",
      "Choose or take a picture.",
      "Tap Send.",
    ],
    tips: [
      "If the photo looks blurry, take it again with good light.",
      "Only send photos you are comfortable sharing.",
    ],
    examplePlaceholder: "Screenshot of the photo button in Messages (add later)",
  },
  {
    slug: "zoom-meeting",
    title: "Join a video call (like Zoom)",
    summary: "Join a meeting using a link someone sent you.",
    steps: [
      "Tap the meeting link in your email or text message.",
      "If asked, allow the app to use your camera and microphone.",
      "Enter your name if the box appears, then tap Join.",
      "If you cannot hear anyone, check that your volume is up and you are not muted.",
    ],
    simpleSteps: [
      "Tap the link.",
      "Allow camera and mic if asked.",
      "Type your name.",
      "Tap Join.",
    ],
    tips: [
      "If the link does not work, ask the host to resend it.",
      "You can turn off your camera if you prefer.",
    ],
    examplePlaceholder: "Illustration of a Join button (add later)",
  },
  {
    slug: "wifi",
    title: "Connect to Wi-Fi at home",
    summary: "Connect your phone or tablet to your home internet.",
    steps: [
      "Open Settings on your device.",
      "Tap Wi-Fi (or Network and Internet on some phones).",
      "Turn Wi-Fi on if it is off.",
      "Tap your network name and enter the password your internet provider or family gave you.",
    ],
    simpleSteps: [
      "Open Settings.",
      "Tap Wi-Fi.",
      "Choose your home network.",
      "Enter the password.",
    ],
    tips: [
      "Write the password on paper and keep it somewhere safe at home.",
      "If it fails, ask someone you trust to read the password slowly.",
    ],
    examplePlaceholder: "Wi-Fi settings screen sketch (add later)",
  },
  {
    slug: "spot-scam-site",
    title: "Spot a risky website",
    summary: "Quick checks before you enter personal information.",
    steps: [
      "Look at the web address carefully. Small spelling changes can be fake.",
      "Look for a small lock icon near the address bar on many browsers.",
      "If a site pushes you to act in the next few minutes, close it and verify elsewhere.",
      "When unsure, search for the company’s official site from a new tab.",
    ],
    simpleSteps: [
      "Read the web address slowly.",
      "Check for a lock icon.",
      "Do not rush.",
      "Search the company name if unsure.",
    ],
    tips: [
      "Your bank’s real site usually matches what is printed on your card.",
      "If something feels wrong, stop and ask a trusted person.",
    ],
    examplePlaceholder: "Example of address bar with lock (add later)",
  },
  {
    slug: "text-basics",
    title: "Send a text message",
    summary: "Send a simple text to a friend or family member.",
    steps: [
      "Open your Messages app.",
      "Tap the button to start a new message.",
      "Type the person’s name or phone number.",
      "Write your message, then tap Send.",
    ],
    simpleSteps: [
      "Open Messages.",
      "New message.",
      "Pick the person.",
      "Type and Send.",
    ],
    tips: [
      "You can hold the microphone to dictate your message on many phones.",
      "Double-check who you are sending to before you tap Send.",
    ],
    examplePlaceholder: "Messages compose screen (add later)",
  },
  {
    slug: "ai-safely",
    title: "Use AI tools more safely",
    summary: "Enjoy helpful tools while protecting private information.",
    steps: [
      "Do not paste passwords, account numbers, or medical record numbers into AI chats.",
      "Treat AI answers as general information, not official advice.",
      "For money or health decisions, confirm with a professional you trust.",
      "If a tool asks for access to your email or files, say no unless you understand why.",
    ],
    simpleSteps: [
      "Keep private numbers out of chats.",
      "Double-check important facts.",
      "Ask a real expert for big decisions.",
    ],
    tips: [
      "It is fine to ask AI to explain something in simpler words.",
      "Log out on shared devices.",
    ],
    examplePlaceholder: "Simple AI safety checklist graphic (add later)",
  },
];

export function getGuideBySlug(slug: string): HelpGuide | undefined {
  return HELP_GUIDES.find((g) => g.slug === slug);
}
