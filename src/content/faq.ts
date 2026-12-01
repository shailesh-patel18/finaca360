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
      id: "is-my-data-safe",
      question: "Is my data safe?",
      answer:
        "Your spending is processed on your phone. We only read payment messages, never OTPs or personal chats, and you can export or delete your data anytime.",
    },
    {
      id: "which-countries",
      question: "Which countries does it work in?",
      answer:
        "Finaca works in any currency worldwide. Automatic payment alert capture launches on Android alongside iOS import, voice, and text entry.",
    },
    {
      id: "does-it-work-on-iphone",
      question: "Does it work on iPhone?",
      answer:
        "Yes. iOS supports import, voice and text entry. Automatic message capture is Android-only because of platform rules.",
    },
    {
      id: "will-it-really-be-free",
      question: "Will it really be free?",
      answer:
        "Yes. The Free plan covers everything you need to track spending. Plus adds extras like unlimited accounts and PDF reports.",
    },
    {
      id: "when-does-it-launch",
      question: "When does it launch?",
      answer:
        "We're opening early access in waves. Join the waitlist and we'll email you first.",
    },
    {
      id: "opt-out-meaning",
      question: "What does 'You can opt out anytime' mean?",
      answer:
        "Every email we send has an unsubscribe link, and you can ask us to delete your email at any time.",
    },
  ],
};
