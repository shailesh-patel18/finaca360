import { FAQ_CONTENT } from "./faq";
import { PRICING_CONTENT } from "./pricing";
import { SITE_CONFIG } from "./site";

export interface ProblemCardCopy {
  id: "typing" | "charts" | "clutter";
  title: string;
  description: string;
}

export interface HowItWorksStepCopy {
  stepNumber: "1" | "2" | "3";
  title: string;
  phonePreview: {
    permissionText?: string;
    monthlyIncomeLabel?: string;
    monthlyIncomeValue?: string;
    inputPlaceholder?: string;
    fixedBillsLabel?: string;
    fixedBillsValue?: string;
    safeToSpendLabel?: string;
    safeToSpendValue?: string;
    livePreviewLabel?: string;
  };
}

export const COPY = {
  site: SITE_CONFIG,
  pricing: PRICING_CONTENT,
  faq: FAQ_CONTENT,
  hero: {
    badge: "Coming soon to iOS and Android",
    heading: "Know what's safe to spend, every day.",
    subheading:
      "Finaca tracks your money automatically, with voice or text. Private by design.",
    primaryCta: "Join the waitlist",
    secondaryCta: "See how it works",
    microcopy: "Free to start. No ads. 3 months of Plus free for early members.",
    platformNote:
      "Auto-capture works on Android. On iOS, add spending by import, voice or text.",
    orbControls: {
      ariaLabel: "Preview budget status orb",
      states: [
        { id: "mint", label: "On track" },
        { id: "amber", label: "Near limit" },
        { id: "coral", label: "Over budget" },
      ] as const,
    },
    mobilePreview: {
      budgetTitle: "Monthly budget",
      safeToSpendLabel: "Safe to spend today",
      safeToSpendValue: "$78",
    },
    phoneMockup: {
      appTitle: "Finaca",
      monthLabel: "October pace",
      safeToSpendLabel: "Safe to spend today",
      safeToSpendValue: "$78",
      salaryDayLabel: "Payday reset",
      salaryDayValue: "1st of month",
      permissionTitle: "Allow Finaca to read bank and card alerts.",
      permissionBody:
        "We only read payment alerts, never OTPs or personal chats. Nothing leaves your phone.",
      allowButton: "Allow",
      skipButton: "Skip, I'll add manually",
      monthlyIncomeLabel: "Monthly income",
      monthlyIncomeValue: "$4,800",
      fixedBillsLabel: "Fixed bills",
      fixedBillsValue: "$1,450",
      livePreviewLabel: "Live preview",
      voiceSampleText: "\"Coffee $5.50\"",
      recentItems: [
        { merchant: "Whole Foods", category: "Groceries", amount: "-$34.20" },
        { merchant: "Spotify", category: "Subscriptions", amount: "-$11.99" },
      ] as const,
      orbStates: {
        mint: {
          amount: "$78",
          pace: "72% of daily budget left",
          statusText: "On track",
          recentMerchant: "Whole Foods",
          recentAmount: "-$34.20",
        },
        amber: {
          amount: "$24",
          pace: "18% of daily budget left",
          statusText: "Near limit",
          recentMerchant: "Uber Ride",
          recentAmount: "-$28.40",
        },
        coral: {
          amount: "-$12",
          pace: "Resets gently to $66 tomorrow",
          statusText: "Over budget",
          recentMerchant: "Concert Tickets",
          recentAmount: "-$94.00",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "Private by design" },
    { id: "biometric", label: "Biometric lock" },
    { id: "no-ads", label: "No ads, ever" },
    { id: "currency", label: "Works in any currency" },
  ] as const,
  problem: {
    eyebrow: "THE PROBLEM",
    heading: "Most money apps get abandoned in 2 weeks.",
    cards: [
      {
        id: "typing",
        title: "Too much typing",
        description: "Manual entry shouldn't feel like a second job.",
      },
      {
        id: "charts",
        title: "Charts, but no answers",
        description: "Lots of data and graphs, but zero actual insights.",
      },
      {
        id: "clutter",
        title: "Clutter and ads",
        description: "Distracted by constant upsells, alerts, and offers.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca fixes all three.",
  },
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    heading: "Set up in 2 minutes.",
    steps: [
      {
        stepNumber: "1",
        title: "Connect or import",
        phonePreview: {
          permissionText:
            "Allow Finaca to read bank and card alerts. We only read payment alerts, never OTPs or personal chats. Nothing leaves your phone.",
        },
      },
      {
        stepNumber: "2",
        title: "Add by voice or text",
        phonePreview: {
          monthlyIncomeLabel: "Monthly income",
          monthlyIncomeValue: "$4,800",
          inputPlaceholder: "Add by voice or text",
          fixedBillsLabel: "Fixed bills",
          fixedBillsValue: "$1,450",
        },
      },
      {
        stepNumber: "3",
        title: "See what's safe to spend",
        phonePreview: {
          fixedBillsLabel: "Fixed bills",
          fixedBillsValue: "$1,450",
          safeToSpendLabel: "Safe to spend today",
          safeToSpendValue: "$78",
          livePreviewLabel: "Live preview",
        },
      },
    ] satisfies readonly HowItWorksStepCopy[],
  },
  features: {
    eyebrow: "FEATURES",
    heading: "Everything you need. Nothing you don't.",
    cards: {
      autoCapture: {
        title: "Auto-capture",
        description: "Tracks your spending automatically.",
        smsLabel: "Alert",
        currencySymbol: "$",
        sampleMerchant: "Whole Foods",
        sampleCategory: "Groceries",
        sampleAmount: "-$34.20",
      },
      voiceEntry: {
        title: "Voice entry",
        description: "Just say it to log it.",
        sampleTranscript: "\"Iced latte $6.50\"",
        sampleTag: "Dining • $6.50",
      },
      smartCategories: {
        title: "Smart categories",
        description: "Automated sorting that makes sense.",
        chips: ["Food", "Groceries", "Bills", "Transport"] as const,
      },
      budgets: {
        title: "Budgets that warn gently",
        description: "Friendly alerts before you overspend.",
        previewLabel: "Monthly pace",
        previewSummary: "$1,420 of $1,950",
      },
      insights: {
        title: "Plain-language insights",
        description: "Financial health, explained simply.",
        exampleBubble: "You spent 18% less on dining this week.",
      },
      exportBackup: {
        title: "Export and backup",
        description: "Take your data with you anytime.",
      },
    },
  },
  privacy: {
    eyebrow: "PRIVACY FIRST",
    heading: "Your data stays yours.",
    bullets: [
      "Processed on your phone",
      "No ads. Never sold.",
      "We never read OTPs or chats",
      "Export or delete anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "Be first to try Finaca.",
    subheading: "Join the waitlist and get 3 months of Plus free at launch.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join the waitlist",
    microcopy: "No spam. Unsubscribe anytime.",
    phonePreview: {
      monthlyIncomeLabel: "Monthly income",
      monthlyIncomeValue: "$4,800",
      safeToSpendLabel: "Safe to spend today",
      safeToSpendValue: "$78",
    },
  },
  successModal: {
    title: "You're on the list!",
    body: "We'll email you when Finaca launches.",
    primaryCta: "Share with a friend",
    secondaryCta: "Close",
    copiedFeedback: "Copied!",
    shareText:
      "I just joined the Finaca waitlist, a private, automatic spending tracker. Join and get 3 months of Plus free.",
    shareTitle: "Join me on the Finaca waitlist",
    copyButtonLabel: "Copy link",
    channels: {
      whatsapp: "WhatsApp",
      x: "X",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
  mobileWaitlistSheet: {
    title: "Join the Finaca Waitlist.",
    body: "Be the first to get early access to automated tracking. We only read payment messages, never OTPs. Nothing leaves your phone.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join Waitlist",
    microcopy: "You can opt out anytime.",
  },
  legal: {
    backHomeLabel: "Back to Finaca",
    lastUpdated: "Updated November 2026",
    privacy: {
      title: "Privacy Promise & Policy",
      subtitle: "How Finaca handles your spending data and your waitlist email.",
      sections: [
        {
          heading: "Your spending data stays on your phone",
          body: "Finaca is designed so your transactions, budgets, and categories are processed directly on your device. When you turn on message capture on Android, Finaca only reads payment confirmation messages from your banks and cards. We never read OTPs, personal chats, or unrelated messages, and nothing leaves your phone unless you explicitly enable optional encrypted cloud backup on Plus.",
        },
        {
          heading: "Waitlist email collection",
          body: "When you join our pre-launch waitlist, we collect only your email address (and optional referral or UTM context if present in the URL) so we can notify you when early access opens and grant your 3 months of Plus at launch. We do not show ads and we never sell or rent your email address to third parties.",
        },
        {
          heading: "Your rights: export, opt out, or delete anytime",
          body: "Every waitlist email includes a one-click unsubscribe link. You can also contact us at hello@finaca.app to export or permanently delete your waitlist record at any time.",
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      subtitle: "Simple terms for the Finaca pre-launch waitlist website.",
      sections: [
        {
          heading: "Pre-launch waitlist access",
          body: "Finaca is currently in pre-launch development for iOS and Android. Joining the waitlist reserves a place in our early-access waves and qualifies early members for 3 months of Finaca Plus at launch, subject to app availability on your device.",
        },
        {
          heading: "Platform differences",
          body: "Automatic payment message capture is supported on Android devices only due to mobile operating system rules. On iOS, Finaca supports file import, voice entry, and text entry.",
        },
        {
          heading: "No financial advice",
          body: "Finaca provides informational spending summaries and daily safe-to-spend estimates based on the numbers you enter or import. Finaca does not provide regulated financial, tax, or investment advice.",
        },
      ],
    },
  },
} as const;
