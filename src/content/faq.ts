export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  heading: string;
  items: readonly FaqItem[];
}

export const FAQ_CONTENT: FaqContent = {
  heading: "Questions, answered.",
  items: [
    {
      id: "switch-bank",
      question: "Do I have to switch banks to use Finaca360?",
      answer:
        "No. Keep your existing business or personal accounts at Chase, Mercury, Wise, PayPal, Stripe, or any local bank. Connect read-only or upload CSV/PDF statements in seconds.",
    },
    {
      id: "rude-reminders",
      question: "Will automated late-invoice reminders sound rude to clients?",
      answer:
        "Never. You review the tone upfront (Day 3 gentle nudge, Day 14 polite follow-up, Day 30 clear notice) and can pause or customize any client in one click so good relationships stay protected.",
    },
    {
      id: "is-my-data-safe",
      question: "Is my business data safe?",
      answer:
        "Yes. Finaca360 uses read-only connections and never stores bank passwords or moves money. Your records are never sold or used for ads, and you can export or delete everything anytime.",
    },
    {
      id: "which-countries",
      question: "Which countries and currencies work?",
      answer:
        "Finaca360 works worldwide across USD, GBP, EUR, CAD, AUD, and more—built for freelancers and small teams billing clients across borders.",
    },
    {
      id: "who-is-it-for",
      question: "Who is Finaca360 built for?",
      answer:
        "Solo freelancers, consultants, creators, agencies, and small business owners who want faster client payments and clear profit without complicated accounting software.",
    },
    {
      id: "do-i-need-accounting",
      question: "Do I need to know accounting?",
      answer:
        "No. Finaca360 speaks plain English—not accounting jargon. Connect your account or upload a statement and see what is safe to pay yourself right away.",
    },
    {
      id: "when-does-it-launch",
      question: "When does it launch?",
      answer:
        "We're opening early access in waves on web, iOS, and Android. Join the waitlist and lock in 3 months of Pro free.",
    },
    {
      id: "opt-out-meaning",
      question: "What does 'You can opt out anytime' mean?",
      answer:
        "Every email we send has a one-click unsubscribe link, and you can email finaca702@gmail.com to export or delete your waitlist record anytime.",
    },
  ],
};
