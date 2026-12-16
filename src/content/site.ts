/**
 * Public-site copy, taken from the reference design. Text in [square brackets] is a placeholder
 * awaiting partner confirmation (docs/ADFP-Partner-Information-Request.docx); do not remove the
 * brackets until the partner has answered.
 */

export const FAQ_TOPICS = ["Applying", "Paying", "Your device", "Support", "Your data"] as const;

export const FAQ: { topic: (typeof FAQ_TOPICS)[number]; q: string; a: string }[] = [
  {
    topic: "Applying",
    q: "Who can apply?",
    a: "Working Nigerians in every sector. The eligibility check tells you in two minutes.",
  },
  {
    topic: "Paying",
    q: "How do repayments work?",
    a: "A fixed amount each month. Self-employed people pay by direct debit. Salaried people repay through salary deduction.",
  },
  {
    topic: "Your device",
    q: "What comes with my device?",
    a: "Your device is set up by IET and comes with a 1-year warranty. To activate your SIM, go to the nearest T2 Mobile outlet. [Confirm warranty terms.]",
  },
  {
    topic: "Your data",
    q: "Is my data safe?",
    a: "We collect only what we need, with your consent. We never store your BVN, ID or bank details.",
  },
  {
    topic: "Applying",
    q: "Do I need collateral or a guarantor?",
    a: "No. LOTUS Bank makes its decision from your application and repayment route. [Confirm with LOTUS Bank.]",
  },
  {
    topic: "Paying",
    q: "What if I leave my job?",
    a: "The device stays yours. LOTUS Bank agrees another way to pay, such as direct debit. [Confirm wording with LOTUS Bank.]",
  },
  {
    topic: "Your device",
    q: "How long does delivery take?",
    a: "Usually 3 to 5 working days after approval, or collect from a LOTUS branch. [Confirm delivery times.]",
  },
  {
    topic: "Paying",
    q: "Can I pay off early?",
    a: "Yes, at any time. [Confirm early repayment terms with LOTUS Bank.]",
  },
  {
    topic: "Support",
    q: "My device has a problem. What do I do?",
    a: "Send us a message on the Help page and choose “Device problem or warranty”. Your device has a 1-year warranty with local repairs. [Confirm warranty terms.]",
  },
  {
    topic: "Support",
    q: "When can I reach support?",
    a: "Monday to Saturday, 8am to 6pm. We reply to messages within one working day.",
  },
];

export const HOME_STEPS = [
  { n: "01", title: "Check eligibility", body: "Four quick questions.", note: "2 minutes", bg: "#EFEBFF", fg: "#22128C" },
  { n: "02", title: "Pick your device", body: "See your monthly price upfront.", note: "Prices shown first", bg: "#FFEDE3", fg: "#C2410C" },
  { n: "03", title: "Get approved", body: "We confirm by phone. LOTUS Bank decides.", note: "No collateral", bg: "#E3F6F4", fg: "#0B6466" },
  { n: "04", title: "Collect it, ready to use", body: "Delivered to you, or collected from a LOTUS branch.", note: "Set up and ready", bg: "#FFF1D6", fg: "#9A5B00" },
];

export const PARTNERS = [
  {
    name: "Imperial EdTech",
    role: "The devices",
    color: "#C8102E",
    tint: "#FDE8EC",
    summary:
      "Supplies and sets up your device.",
    points: ["Laptops, tablets and phones", "Delivery and 1-year warranty", "Local support and repairs"],
  },
  {
    name: "LOTUS Bank",
    role: "The financing",
    color: "#0B6466",
    tint: "#E3F6F4",
    summary:
      "Pays upfront. You repay monthly.",
    points: ["No collateral", "Repay by salary or direct debit", "Branches to help you apply"],
  },
  {
    name: "T2 Mobile",
    role: "The connection",
    color: "#C2410C",
    tint: "#FFEDE3",
    summary: "Helps you activate your SIM.",
    points: ["Activate your SIM at your nearest T2 Mobile outlet", "Shops and agents to help you"],
  },
];

export const HOW_IT_WORKS = [
  { n: "1", title: "Check eligibility", who: "ADFP", color: "#22128C", tint: "#EFEBFF", body: "Four questions. No ID or bank details yet." },
  { n: "2", title: "Choose your device", who: "Imperial EdTech", color: "#C8102E", tint: "#FDE8EC", body: "Compare by monthly price. Set-up and warranty included." },
  { n: "3", title: "Apply", who: "ADFP", color: "#22128C", tint: "#EFEBFF", body: "Share your details and choose how to repay. We call to confirm." },
  { n: "4", title: "LOTUS Bank decides", who: "LOTUS Bank", color: "#0B6466", tint: "#E3F6F4", body: "LOTUS Bank checks your application and asks for your BVN, ID and repayment account." },
  { n: "5", title: "Set up and ready", who: "Imperial EdTech", color: "#C2410C", tint: "#FFEDE3", body: "IET sets up your device. To activate your SIM, go to the nearest T2 Mobile outlet." },
  { n: "6", title: "Delivered or collected", who: "Imperial EdTech", color: "#9A5B00", tint: "#FFF1D6", body: "Delivered, or collect from a LOTUS branch. Track it online." },
];

export const LEGAL = {
  privacy: [
    "[Full privacy notice to be provided by the partners’ data protection officers.]",
    "What we collect: your answers to the eligibility check, your contact details, employment or business details and the device you choose.",
    "What we don’t collect: your BVN, ID numbers and bank details are entered on LOTUS Bank’s own pages and are not stored by ADFP.",
    "Who we share with: LOTUS Bank, to assess your application; Imperial EdTech, to set up and deliver your device. Only with your consent.",
  ],
  terms: [
    "[Terms to be provided by the partners’ legal teams. Credit terms are set by LOTUS Bank in your financing agreement.]",
  ],
};
