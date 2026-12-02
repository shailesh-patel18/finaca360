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
    badge: "Built for freelancers & small teams",
    heading: "Get paid faster. Know what's safe to keep.",
    subheading:
      "Finaca chases late client bills automatically, separates work from personal money in one tap, and protects your profit.",
    primaryCta: "Join the waitlist",
    secondaryCta: "See how it works",
    microcopy: "Free to start. 3 months of Pro free for early members.",
    platformNote:
      "Works on web, iOS, and Android. Connect read-only or upload statements anytime.",
    orbControls: {
      ariaLabel: "Preview cashflow status orb",
      states: [
        { id: "mint", label: "Healthy cash" },
        { id: "amber", label: "Late invoices" },
        { id: "coral", label: "Cash crunch" },
      ] as const,
    },
    mobilePreview: {
      budgetTitle: "Business cashflow",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
    },
    phoneMockup: {
      appTitle: "Finaca",
      monthLabel: "True cashflow",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
      salaryDayLabel: "Unpaid invoices",
      salaryDayValue: "$4,200 overdue",
      permissionTitle: "Separate work & personal in 1 tap.",
      permissionBody:
        "Spot unpaid client bills, hidden payment fees, and taxes before you spend.",
      allowButton: "Connect read-only",
      skipButton: "Upload statement",
      monthlyIncomeLabel: "Cash in bank",
      monthlyIncomeValue: "$6,800",
      fixedBillsLabel: "Taxes & bills held",
      fixedBillsValue: "$4,320",
      livePreviewLabel: "Live forecast",
      voiceSampleText: "Invoice #104 paid",
      recentItems: [
        { merchant: "Acme Studio Paid", category: "Client Work", amount: "+$1,850" },
        { merchant: "Stripe FX Fee Alert", category: "Fees", amount: "-$42.00" },
      ] as const,
      orbStates: {
        mint: {
          amount: "$2,480",
          pace: "Taxes & upcoming bills already covered",
          statusText: "Healthy cash",
          recentMerchant: "Acme Studio Paid",
          recentAmount: "+$1,850",
        },
        amber: {
          amount: "$640",
          pace: "2 client invoices overdue (14 days)",
          statusText: "Late invoices",
          recentMerchant: "Reminder sent • North",
          recentAmount: "$1,400 due",
        },
        coral: {
          amount: "-$320",
          pace: "Rent & tax due before next client pays",
          statusText: "Cash crunch",
          recentMerchant: "High FX fee spotted",
          recentAmount: "-$142.00",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "Read-only access" },
    { id: "biometric", label: "Get paid on time" },
    { id: "no-ads", label: "No ads, ever" },
    { id: "currency", label: "Works in any currency" },
  ] as const,
  problem: {
    eyebrow: "THE PROBLEM",
    heading: "Working hard shouldn't leave your bank empty.",
    cards: [
      {
        id: "typing",
        title: "Chasing late clients",
        description: "Waiting 30–60 days to get paid and awkwardly reminding clients yourself.",
      },
      {
        id: "charts",
        title: "Mixed money & tax shock",
        description:
          "Seeing $5,000 in the bank, spending it, then getting hit by tax and software bills.",
      },
      {
        id: "clutter",
        title: "Messy accounting tools",
        description:
          "Software built for full-time accountants instead of owners who just want clear answers.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca fixes all three.",
  },
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    heading: "Clarity in 2 minutes.",
    steps: [
      {
        stepNumber: "1",
        title: "Connect or upload",
        phonePreview: {
          permissionText:
            "Connect your work account read-only or upload a statement. We never move money or see passwords.",
        },
      },
      {
        stepNumber: "2",
        title: "Tag work vs. personal",
        phonePreview: {
          monthlyIncomeLabel: "Cash in bank",
          monthlyIncomeValue: "$6,800",
          inputPlaceholder: "Reminder sent to client",
          fixedBillsLabel: "Taxes & bills held",
          fixedBillsValue: "$4,320",
        },
      },
      {
        stepNumber: "3",
        title: "See what's safe to keep",
        phonePreview: {
          fixedBillsLabel: "Taxes & bills held",
          fixedBillsValue: "$4,320",
          safeToSpendLabel: "Safe to pay yourself",
          safeToSpendValue: "$2,480",
          livePreviewLabel: "Live forecast",
        },
      },
    ] satisfies readonly HowItWorksStepCopy[],
  },
  features: {
    eyebrow: "FEATURES",
    heading: "Everything that protects your profit.",
    cards: {
      autoCapture: {
        title: "Late-invoice chaser",
        description: "Polite automatic reminders until your client pays.",
        smsLabel: "Due",
        currencySymbol: "$",
        sampleMerchant: "Acme Studio Paid",
        sampleCategory: "Invoice #104",
        sampleAmount: "+$1,850",
      },
      voiceEntry: {
        title: "Safe-to-keep number",
        description: "Know what's yours after taxes and bills.",
        sampleTranscript: "Taxes reserved",
        sampleTag: "Safe • $2,480",
      },
      smartCategories: {
        title: "1-tap Work vs. Personal",
        description: "Separate business expenses from personal spending in seconds.",
        chips: ["Client Work", "Software", "Taxes", "Personal"] as const,
      },
      budgets: {
        title: "Hidden fee alerts",
        description: "Spots costly card fees and forgotten subscriptions early.",
        previewLabel: "Fees spotted",
        previewSummary: "$142/mo leak",
      },
      insights: {
        title: "Plain-language cash view",
        description: "See cash shortages weeks before they happen.",
        exampleBubble: "Client #3 is 12 days late — polite reminder sent.",
      },
      exportBackup: {
        title: "Accountant-ready export",
        description: "Send clean reports to your tax person in one click.",
      },
    },
  },
  privacy: {
    eyebrow: "PRIVACY FIRST",
    heading: "Read-only. Your money never moves.",
    bullets: [
      "Read-only bank access — we can't move funds",
      "Work and personal data stay private",
      "No ads. No loan spam. Never sold.",
      "Export or delete everything anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "Be first to try Finaca.",
    subheading: "Join the waitlist and get 3 months of Pro free at launch.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join the waitlist",
    microcopy: "No spam. Unsubscribe anytime.",
    phonePreview: {
      monthlyIncomeLabel: "Cash in bank",
      monthlyIncomeValue: "$6,800",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
    },
  },
  successModal: {
    title: "You're on the list!",
    body: "We'll email you when early access opens for freelancers and small teams.",
    primaryCta: "Share with a friend",
    secondaryCta: "Close",
    copiedFeedback: "Copied!",
    shareText:
      "I just joined the Finaca waitlist — a simple cashflow tool that chases late invoices and shows true profit. Get 3 months of Pro free.",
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
    body: "Be first to automate late-invoice reminders, separate work from personal spending, and see what's safe to keep.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join Waitlist",
    microcopy: "Read-only and zero spam. Unsubscribe anytime.",
  },
  legal: {
    backHomeLabel: "Back to Finaca",
    lastUpdated: "Updated December 2026",
    privacy: {
      title: "Privacy Promise & Policy",
      subtitle: "How Finaca handles your business records and your waitlist email.",
      sections: [
        {
          heading: "Read-only access and strict data control",
          body: "Finaca uses read-only connections and uploaded statements strictly to separate work vs. personal spending, surface overdue invoices, spot fee leaks, and calculate what is safe to pay yourself. We never store your banking passwords, we cannot initiate transfers, and we never sell or rent your business data to lenders or advertisers.",
        },
        {
          heading: "Waitlist email collection",
          body: "When you join our pre-launch waitlist, we collect only your email address (and optional referral or campaign context if present in the URL) so we can invite you to early access and grant your 3 months of Finaca Pro at launch. We do not show ads and we never sell or share your email address.",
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
          body: "Finaca is currently in pre-launch development across web, iOS, and Android. Joining the waitlist reserves a place in our early-access waves and qualifies early members for 3 months of Finaca Pro free at launch.",
        },
        {
          heading: "Product scope",
          body: "Finaca provides cashflow visibility, automatic client invoice reminders, expense tagging, and fee alerts based on the accounts or statements you connect.",
        },
        {
          heading: "Not accounting, tax, or investment advice",
          body: "Finaca's tax reserve and cashflow estimates are informational tools to help business owners stay organized. Finaca does not provide regulated financial, legal, tax filing, or investment advice.",
        },
      ],
    },
  },
} as const;
