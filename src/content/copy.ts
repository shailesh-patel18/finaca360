import { FAQ_CONTENT } from "./faq";
import { PRICING_CONTENT } from "./pricing";
import { SITE_CONFIG } from "./site";

export interface ProblemCardCopy {
  id: "typing" | "charts" | "clutter";
  tag: string;
  title: string;
  description: string;
}

export interface HowItWorksStepCopy {
  stepNumber: "1" | "2" | "3";
  title: string;
  caption: string;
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
    badge: "For solo founders, agencies & 1099 freelancers",
    heading: "Get paid on time. Know what's safe to keep.",
    subheading:
      "Connect read-only or upload a CSV—Finaca360 chases overdue client invoices automatically, separates work from personal spending in 1 tap, and holds taxes before showing your true take-home pay.",
    primaryCta: "Join early access",
    secondaryCta: "Try live demo",
    microcopy: "Free to start · Early members get 3 months of Pro free ($87 value).",
    platformNote:
      "No switching banks. Works alongside Stripe, Wise, PayPal, Mercury & bank CSVs on Web, iOS, and Android.",
    orbControls: {
      ariaLabel: "Preview live cashflow scenarios",
      states: [
        { id: "mint", label: "Healthy cash" },
        { id: "amber", label: "$4,200 overdue" },
        { id: "coral", label: "Tax week crunch" },
      ] as const,
    },
    mobilePreview: {
      budgetTitle: "Business cashflow",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
    },
    workspace: {
      brandTitle: "Finaca360 Workspace",
      sources: ["Stripe", "Wise", "Mercury CSV"] as const,
      floatingBadgeTitle: "Invoice #104 Paid · +$1,850",
      floatingBadgeSub: "Collected automatically after Day-7 polite nudge",
      kpiLabels: {
        safeToKeep: "Safe to pay yourself",
        inBank: "Cash in bank",
        held: "Taxes & bills held",
        overdue: "Overdue invoices",
      },
      ledgerRows: [
        {
          client: "Acme Studio",
          meta: "Inv #104 · Auto-reminder sent 7d ago",
          status: "Paid today",
          amount: "+$1,850",
          tone: "mint",
        },
        {
          client: "Northline Co.",
          meta: "Inv #109 · Day-14 polite follow-up queued",
          status: "14d late",
          amount: "$2,350",
          tone: "amber",
        },
        {
          client: "Figma + Cloud Stack",
          meta: "Work expense · 1-tap tagged",
          status: "Tax deductible",
          amount: "-$133",
          tone: "neutral",
        },
      ] as const,
    },
    phoneMockup: {
      appTitle: "Finaca360",
      monthLabel: "True cashflow",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
      salaryDayLabel: "Unpaid invoices",
      salaryDayValue: "$4,200 overdue",
      permissionTitle: "Separate work & personal in 1 tap.",
      permissionBody:
        "Spot unpaid client bills, hidden payment fees, and taxes before you spend.",
      allowButton: "Connect read-only",
      skipButton: "Upload CSV statement",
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
          inBank: "$6,800",
          held: "$4,320",
          overdue: "$1,850",
          pace: "Taxes (25%) & upcoming SaaS bills already set aside",
          statusText: "Healthy cash",
          recentMerchant: "Acme Studio Paid",
          recentAmount: "+$1,850",
        },
        amber: {
          amount: "$940",
          inBank: "$4,120",
          held: "$3,180",
          overdue: "$4,200",
          pace: "2 client invoices overdue — polite reminders active",
          statusText: "Overdue follow-up",
          recentMerchant: "Reminder queued • Northline",
          recentAmount: "$2,350 due",
        },
        coral: {
          amount: "$380",
          inBank: "$3,400",
          held: "$3,020",
          overdue: "$4,200",
          pace: "Quarterly tax + software renewals hit in 9 days",
          statusText: "Reserve tight",
          recentMerchant: "Card FX fee spotted",
          recentAmount: "-$142/mo leak",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "No switching banks" },
    { id: "biometric", label: "Read-only bank & CSV sync" },
    { id: "no-ads", label: "Zero ads or loan spam" },
    { id: "currency", label: "Works with Stripe, Wise & PayPal" },
  ] as const,
  problem: {
    eyebrow: "WHY EXISTING TOOLS FAIL FREELANCERS",
    heading: "Full bank balances lie. Manual chasing steals your week.",
    subheading:
      "You don't struggle because you can't earn. You struggle because nobody shows you the real cash number or chases late clients cleanly.",
    cards: [
      {
        id: "typing",
        tag: "01 / LATE CLIENTS",
        title: "Awkwardly chasing overdue invoices",
        description:
          "Sending 4 manual 'just following up' emails—or waiting 45 days silently so you don't upset a good client.",
      },
      {
        id: "charts",
        tag: "02 / BANK ILLUSION",
        title: "Spending money that belongs to taxes",
        description:
          "Seeing $6,800 in your account, paying yourself, and getting blindsided later by quarterly taxes and renewals.",
      },
      {
        id: "clutter",
        tag: "03 / ACCOUNTING BLOAT",
        title: "CPA software built for full-time bookkeepers",
        description:
          "QuickBooks and Xero bury owners in debits, reconciliations, and menus when you just want one clear answer.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca360 solves all three in under 2 minutes.",
  },
  liveDemo: {
    eyebrow: "TRY IT LIVE",
    heading: "See how Finaca360 pays for itself before you join.",
    subheading:
      "Test your real numbers, preview the exact polite emails Finaca360 sends to late clients, and try 1-tap expense splitting right here.",
    tabs: [
      { id: "calculator", label: "Safe-to-Keep Calculator" },
      { id: "chaser", label: "Late-Invoice Chaser Preview" },
      { id: "splitter", label: "1-Tap Work vs. Personal" },
    ] as const,
    sampleInvoices: [
      { id: "acme", client: "Acme Studio", invoiceNo: "#104", amount: 1850 },
      { id: "northline", client: "Northline Co.", invoiceNo: "#109", amount: 2350 },
    ] as const,
    chaserStages: [
      {
        id: "day3",
        label: "Day 3 · Gentle Nudge",
        subject: "Quick check-in on Invoice {{inv}} ({{amount}})",
        toneBadge: "Warm & Friendly",
        body: "Hi {{client}} team,\n\nHope your week is going well! Quick friendly note that Invoice {{inv}} for {{amount}} passed its due date 3 days ago.\n\nCould you let me know when payment is scheduled? Happy to resend the PDF or payment link if helpful.\n\nThanks so much!",
      },
      {
        id: "day14",
        label: "Day 14 · Polite Follow-Up",
        subject: "Follow-up: Invoice {{inv}} now 14 days past due",
        toneBadge: "Firm & Courteous",
        body: "Hi {{client}} accounts team,\n\nFollowing up on Invoice {{inv}} ({{amount}}), now two weeks past due. I reserve my monthly studio capacity around settled schedules, so getting this cleared this week would help keep things running smoothly.\n\nPlease confirm a payment date by Friday—thank you!",
      },
      {
        id: "day30",
        label: "Day 30 · Clear Final Notice",
        subject: "Action needed: Overdue Invoice {{inv}} ({{amount}})",
        toneBadge: "Clear & Direct",
        body: "Hi {{client}},\n\nInvoice {{inv}} for {{amount}} is now 30 days overdue. To avoid pausing ongoing deliverables or applying late terms, please arrange transfer within 3 business days and reply with confirmation.\n\nIf there is a billing issue on your end, let me know today so we can resolve it.",
      },
    ] as const,
    splitterItems: [
      { id: "figma", merchant: "Figma Professional", date: "Today", amount: 15, defaultKind: "work" as const },
      { id: "groceries", merchant: "Whole Foods Market", date: "Today", amount: 64, defaultKind: "personal" as const },
      { id: "aws", merchant: "AWS Cloud Hosting", date: "Yesterday", amount: 118, defaultKind: "work" as const },
      { id: "coffee", merchant: "Blue Bottle · Client Sync", date: "Dec 1", amount: 28, defaultKind: "work" as const },
    ] as const,
  },
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    heading: "Connect once. Clear numbers every morning.",
    steps: [
      {
        stepNumber: "1",
        title: "Connect read-only or upload CSV",
        caption: "Sync Stripe, Wise, PayPal, or drop any bank CSV. Zero passwords stored.",
        phonePreview: {
          permissionText:
            "Read-only link or instant CSV import. Finaca360 can read balances—never move a cent.",
        },
      },
      {
        stepNumber: "2",
        title: "Split work & chase overdue bills",
        caption: "1-tap tags clean mixed cards while polite reminders collect unpaid invoices.",
        phonePreview: {
          monthlyIncomeLabel: "Cash in bank",
          monthlyIncomeValue: "$6,800",
          inputPlaceholder: "Reminder sent • Northline",
          fixedBillsLabel: "Taxes & bills held",
          fixedBillsValue: "$4,320",
        },
      },
      {
        stepNumber: "3",
        title: "Pay yourself with zero tax shock",
        caption: "Open one screen before paying yourself and export clean CPA files anytime.",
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
    eyebrow: "WHAT YOU GET",
    heading: "Automated invoice reminders & real profit tracking.",
    subheading:
      "Every feature answers a real cashflow question—no vanity charts or complex double-entry clutter.",
    cards: {
      autoCapture: {
        title: "Automated late-invoice chaser",
        description:
          "Polite multi-stage follow-ups until your client pays—without sounding pushy.",
        smsLabel: "Day 7",
        currencySymbol: "$",
        sampleMerchant: "Acme Studio Paid",
        sampleCategory: "Invoice #104",
        sampleAmount: "+$1,850",
      },
      voiceEntry: {
        title: "Daily safe-to-keep number",
        description: "See exact owner pay after setting aside taxes and recurring bills.",
        sampleTranscript: "25% tax reserved",
        sampleTag: "Safe • $2,480",
      },
      smartCategories: {
        title: "1-tap Work vs. Personal split",
        description: "Clean mixed debit or credit card feeds in 60 seconds every week.",
        chips: ["Client Work", "Software", "Taxes", "Personal"] as const,
      },
      budgets: {
        title: "Hidden card & FX fee alerts",
        description:
          "Catches silent 3% FX markups, payout fees, and forgotten SaaS renewals early.",
        previewLabel: "Fees spotted",
        previewSummary: "$142/mo leak",
      },
      insights: {
        title: "13-week cash crunch radar",
        description: "Warns you weeks before a slow client payment tightens payroll or rent.",
        exampleBubble: "Northline is 14d late — polite reminder queued.",
      },
      exportBackup: {
        title: "Accountant-ready tax export",
        description: "Download clean work-only logs for your CPA or tax season in one click.",
      },
    },
  },
  comparison: {
    eyebrow: "FINACA360 VS. THE OLD WAY",
    heading: "Skip spreadsheet math and accountant bloat.",
    subheading:
      "Keep your current bank. Replace messy tabs and uncomfortable follow-up emails with one fast workspace.",
    rows: [
      {
        feature: "Chasing overdue client invoices",
        spreadsheets: "Manual Gmail drafts & sticky notes",
        accounting: "Cold generic PDF reminders or paid add-ons",
        finaca: "Polite automated 3 / 14 / 30-day follow-ups",
      },
      {
        feature: "Knowing what's safe to pay yourself",
        spreadsheets: "1-hour weekend formula math",
        accounting: "Confusing P&L reports weeks later",
        finaca: "1 clear daily number (after tax & bills)",
      },
      {
        feature: "Mixed business & personal cards",
        spreadsheets: "Highlighting CSV rows every month",
        accounting: "Complex journal rules & CPA cleanup",
        finaca: "1-tap swipe & auto-memorized rules",
      },
      {
        feature: "Spotting FX & forgotten SaaS leaks",
        spreadsheets: "Almost never caught until year-end",
        accounting: "Buried inside merchant fee accounts",
        finaca: "Instant monthly leak alerts ($142/mo avg)",
      },
      {
        feature: "Time to set up & weekly upkeep",
        spreadsheets: "2–4 hrs / month",
        accounting: "Days of setup + accountant help",
        finaca: "Under 2 minutes · Read-only or CSV",
      },
      {
        feature: "Monthly cost",
        spreadsheets: "Free + hours of stress",
        accounting: "$35 – $99 / month",
        finaca: "$0 Starter · $29 / month Pro",
      },
    ] as const,
  },
  aboutSection: {
    eyebrow: "WHO WE ARE & WHAT WE SOLVE",
    heading: "Built for independent earners tired of guessing their true profit.",
    lead: "Finaca360 started after watching skilled freelancers, designers, developers, and tiny agencies earn healthy monthly revenue—yet still feel broke on tax week or awkward chasing late client bills.",
    storyParagraphs: [
      "Every tool on the market fell into two broken camps: heavy accounting platforms built for certified bookkeepers, or consumer budgeting apps that can't handle irregular client payouts and mixed expenses.",
      "We are building Finaca360 from the ground up with one rule: show every solo founder and small team what money is truly theirs to keep today, and automate the uncomfortable job of collecting overdue invoices.",
    ],
    founderCard: {
      name: "Shailesh Patel",
      role: "Founder & Product Builder · Finaca360",
      avatarSrc: "/images/shailesh-patel.jpg",
      avatarAlt: "Portrait of Shailesh Patel, Founder of Finaca360",
      linkedinUrl: "https://www.linkedin.com/in/shailesh-patel-3102bb277",
      note: "\"We didn't build another bank or another spreadsheet. If Finaca360 saves you from chasing just one overdue client or catching one forgotten fee, it pays for an entire year of Pro.\"",
    },
    whatWeSolveTitle: "What V1 solves out of the box",
    solvedItems: [
      {
        title: "Overdue invoice recovery",
        detail: "Respectful automated reminders at Day 3, Day 14, and Day 30 until settled.",
      },
      {
        title: "True Safe-to-Keep balance",
        detail: "Automatically subtracts estimated taxes + upcoming bills before owner pay.",
      },
      {
        title: "Work vs. Personal hygiene",
        detail: "Untangle shared cards in 1 tap so tax prep takes minutes, not weekends.",
      },
      {
        title: "Zero bank switching",
        detail: "Read-only feed or instant CSV/PDF upload—your accounts stay untouched.",
      },
    ] as const,
    roadmapTitle: "Pre-launch release plan",
    roadmapPhases: [
      {
        tag: "V1 · Early Access",
        items: "Automated invoice chasers, Safe-to-Keep engine, 1-tap split, CSV/XLSX/PDF CPA export",
      },
      {
        tag: "V1.2 · Waitlist Voted",
        items: "Multi-currency FX leak scanner, client late-pay reliability score, read-only accountant link",
      },
    ] as const,
  },
  privacy: {
    eyebrow: "SECURITY & READ-ONLY ARCHITECTURE",
    heading: "Read-only. Your money never moves.",
    bullets: [
      "Read-only bank & CSV access — we can never initiate transfers",
      "Work and personal records stay strictly private to your workspace",
      "Zero ads, zero credit-score scraping, zero loan spam",
      "Export clean CSV/XLSX/PDF or permanently wipe your account anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "Stop guessing. Get paid faster.",
    subheading: "Join early access today and lock in 3 months of Finaca360 Pro free at launch.",
    inputPlaceholder: "Enter your work or personal email",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Free to join · Takes 5 seconds · Unsubscribe anytime.",
    phonePreview: {
      monthlyIncomeLabel: "Cash in bank",
      monthlyIncomeValue: "$6,800",
      safeToSpendLabel: "Safe to pay yourself",
      safeToSpendValue: "$2,480",
    },
  },
  successModal: {
    title: "You're on the early-access list!",
    body: "We'll invite early waitlist members in waves and apply your 3 months of Pro free at launch.",
    primaryCta: "Share referral link",
    secondaryCta: "Done",
    copiedFeedback: "Copied!",
    painQuestion: "Quick 1-tap vote: What's your #1 cash headache right now?",
    painOptions: [
      { id: "late-invoices", label: "Chasing late clients" },
      { id: "safe-to-keep", label: "Knowing what's safe to spend" },
      { id: "work-personal", label: "Mixing work & personal" },
      { id: "fees-taxes", label: "Hidden fees & taxes" },
    ] as const,
    painSavedText: "Vote saved — this helps shape V1!",
    shareText:
      "I just joined the Finaca360 waitlist — it chases overdue client invoices automatically and shows what's safe to keep after taxes. Get 3 months Pro free:",
    shareTitle: "Join me on the Finaca360 waitlist",
    copyButtonLabel: "Copy link",
    channels: {
      whatsapp: "WhatsApp",
      x: "X",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
  mobileWaitlistSheet: {
    title: "Get 3 months of Finaca360 Pro free.",
    body: "Reserve your early-access spot. Automate late-invoice chasers, split work vs. personal money, and protect your profit.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Read-only by design · Zero spam · Unsubscribe anytime.",
  },
  legal: {
    backHomeLabel: "Back to Finaca360",
    lastUpdated: "Updated December 2026",
    privacy: {
      title: "Privacy Promise & Policy",
      subtitle: "How Finaca360 handles your business records and your waitlist email.",
      sections: [
        {
          heading: "Read-only access and strict data control",
          body: "Finaca360 uses read-only connections and uploaded statements strictly to separate work vs. personal spending, surface overdue invoices, spot fee leaks, and calculate what is safe to pay yourself. We never store your banking passwords, we cannot initiate transfers, and we never sell or rent your business data to lenders or advertisers.",
        },
        {
          heading: "Waitlist email collection",
          body: "When you join our pre-launch waitlist, we collect only your email address (plus optional referral/UTM context and your optional 1-tap pain vote) so we can invite you to early access and grant your 3 months of Finaca360 Pro free at launch. We do not show ads and we never sell or share your email address.",
        },
        {
          heading: "Your rights: export, opt out, or delete anytime",
          body: "Every waitlist email includes a one-click unsubscribe link. You can also contact us at finaca702@gmail.com to export or permanently delete your waitlist record at any time.",
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      subtitle: "Simple terms for the Finaca360 pre-launch waitlist website.",
      sections: [
        {
          heading: "Pre-launch waitlist access",
          body: "Finaca360 is currently in pre-launch development across web, iOS, and Android. Joining the waitlist reserves a place in our early-access waves and qualifies early members for 3 months of Finaca360 Pro free at launch.",
        },
        {
          heading: "Product scope",
          body: "Finaca360 provides cashflow visibility, automated client invoice reminders, expense tagging, and fee alerts based on the accounts or statements you connect.",
        },
        {
          heading: "Not accounting, tax, or investment advice",
          body: "Finaca360's tax reserve and cashflow estimates are informational tools to help business owners stay organized. Finaca360 does not provide regulated financial, legal, tax filing, or investment advice.",
        },
      ],
    },
  },
} as const;
