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
    badge: "Business cashflow & invoice assistant for freelancers",
    heading: "Get paid on time. Know what's safe to keep.",
    subheading:
      "Finaca360 is your daily business profit hub, not just a reminder bot and not bloated CPA software. Connect Stripe, Wise, bank feeds, or CSVs to chase late invoices, separate work from personal charges, and hold your own tax reserve.",
    primaryCta: "Join early access",
    secondaryCta: "Try live demo",
    microcopy: "Free to start. Founding members get 3 months of Pro free ($87 value).",
    platformNote:
      "Keep your current bank. Works with Stripe, Wise, PayPal, Mercury, and CSV statements.",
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
      floatingBadgeSub: "Collected automatically after Day 7 gentle nudge",
      kpiLabels: {
        safeToKeep: "Safe to pay yourself",
        inBank: "Cash in bank",
        held: "Your tax + bills reserve",
        overdue: "Overdue invoices",
      },
      ledgerRows: [
        {
          client: "Acme Studio",
          meta: "Inv #104 · Q4 Webflow Sprint · Paid 7d after nudge",
          status: "Paid today",
          amount: "+$1,850",
          tone: "mint",
        },
        {
          client: "Northline Co.",
          meta: "Inv #109 · Mobile UI Audit · Day 14 reminder queued",
          status: "14d late",
          amount: "$2,350",
          tone: "amber",
        },
        {
          client: "Figma + Cloud Stack",
          meta: "Work expense · 1-tap tagged for CPA export",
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
        "Spot unpaid client bills, hidden payment fees, and your tax reserve before you spend.",
      allowButton: "Connect read-only",
      skipButton: "Upload CSV statement",
      monthlyIncomeLabel: "Cash in bank",
      monthlyIncomeValue: "$6,800",
      fixedBillsLabel: "Your reserve + bills held",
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
          pace: "Your chosen tax % reserve and upcoming SaaS bills already covered",
          statusText: "Healthy cash",
          recentMerchant: "Acme Studio Paid",
          recentAmount: "+$1,850",
        },
        amber: {
          amount: "$940",
          inBank: "$4,120",
          held: "$3,180",
          overdue: "$4,200",
          pace: "2 client invoices overdue. Polite follow-ups running automatically",
          statusText: "Overdue follow-up",
          recentMerchant: "Reminder queued · Northline",
          recentAmount: "$2,350 due",
        },
        coral: {
          amount: "$380",
          inBank: "$3,400",
          held: "$3,020",
          overdue: "$4,200",
          pace: "Upcoming tax reserve + software renewals due in 9 days",
          statusText: "Reserve tight",
          recentMerchant: "Card FX fee spotted",
          recentAmount: "-$142/mo leak",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "No switching banks" },
    { id: "biometric", label: "Read-only sync, CSV, or PDF" },
    { id: "no-ads", label: "Zero ads or loan spam" },
    { id: "currency", label: "Global · US, UK, AU, India & EU" },
  ] as const,
  problem: {
    eyebrow: "WHY EXISTING TOOLS FAIL FREELANCERS",
    heading: "Full bank balances lie. Manual chasing steals your week.",
    subheading:
      "You do not struggle because you cannot earn. You struggle because spreadsheets hide your real take-home cash and nobody chases late clients cleanly.",
    cards: [
      {
        id: "typing",
        tag: "01. LATE CLIENTS",
        title: "Awkwardly chasing overdue invoices",
        description:
          "Sending 4 manual 'just following up' emails in Gmail, or waiting 45 days silently so you do not upset a good client.",
      },
      {
        id: "charts",
        tag: "02. BANK ILLUSION",
        title: "Spending money meant for local taxes",
        description:
          "Seeing $6,800 in your checking account, paying yourself, and getting hit later by local income tax or software renewals.",
      },
      {
        id: "clutter",
        tag: "03. ACCOUNTING BLOAT",
        title: "CPA software built for full-time bookkeepers",
        description:
          "QuickBooks and Xero bury owners in debits, reconciliations, and menus when you just want clear numbers and fast payments.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca360 solves all three in under 2 minutes.",
  },
  liveDemo: {
    eyebrow: "TRY IT LIVE",
    heading: "See how Finaca360 pays for itself before you join.",
    subheading:
      "Test your own local tax % and numbers, inspect a realistic project reminder email, and try 1-tap business expense splitting.",
    tabs: [
      { id: "calculator", label: "Safe-to-Keep Calculator" },
      { id: "chaser", label: "Late-Invoice Chaser Preview" },
      { id: "splitter", label: "1-Tap Work vs. Personal" },
    ] as const,
    sampleInvoices: [
      {
        id: "acme",
        client: "Acme Studio",
        contactName: "Maya",
        projectTitle: "Q4 Brand & Webflow Sprint",
        dueDate: "Due Nov 18",
        invoiceNo: "#104",
        amount: 1850,
      },
      {
        id: "northline",
        client: "Northline Co.",
        contactName: "Jordan",
        projectTitle: "Mobile Onboarding UI Audit",
        dueDate: "Due Nov 12",
        invoiceNo: "#109",
        amount: 2350,
      },
    ] as const,
    chaserStages: [
      {
        id: "day3",
        label: "Day 3 · Gentle Nudge",
        subject: "{{project}} (Invoice {{inv}} for {{amount}}) check-in",
        toneBadge: "Warm & Friendly",
        body: "Hi {{contact}},\n\nHope your launch week with {{client}} is going smoothly. Just flagging that Invoice {{inv}} ({{amount}}) for the {{project}} wrapped up on {{dueDate}} and is now 3 days past due.\n\nIf it already went out, ignore this note. Otherwise, I attached the PDF and direct payment link below so your team does not have to dig for it.\n\nBest,\nShailesh",
      },
      {
        id: "day14",
        label: "Day 14 · Polite Follow-Up",
        subject: "Checking payment date for {{project}} (Invoice {{inv}})",
        toneBadge: "Firm & Courteous",
        body: "Hi {{contact}} and {{client}} accounts team,\n\nCircling back on Invoice {{inv}} ({{amount}}) for {{project}}, now 14 days past {{dueDate}}. I plan my monthly studio hours around settled schedules, so having a confirmed transfer date by Friday keeps upcoming sprints on track.\n\nThe direct link and PDF copy are right below. Let me know if anything is needed on my end.",
      },
      {
        id: "day30",
        label: "Day 30 · Clear Final Notice",
        subject: "Action needed: {{project}} Invoice {{inv}} is 30 days overdue",
        toneBadge: "Clear & Direct",
        body: "Hi {{contact}},\n\nInvoice {{inv}} ({{amount}}) for the {{project}} is now 30 days past {{dueDate}}. Per our agreement, please settle the balance within 3 business days using the link below and reply with payment confirmation so we do not need to pause ongoing support.\n\nIf there is a billing hold or PO question, reply today and I will help clear it.",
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
    eyebrow: "HOW IT WORKS & HOW DATA GETS IN",
    heading: "4 simple ways to add data. Zero manual typing.",
    subheading:
      "Connect accounts automatically or drop files anytime. No bank switching or accounting setup required.",
    dataMethods: [
      {
        title: "Read-only bank & card sync",
        detail: "Auto-imports payouts and card spend securely. Never moves a dollar.",
      },
      {
        title: "Stripe, Wise & PayPal links",
        detail: "Syncs sent invoices, settlement status, and cross-border FX fees.",
      },
      {
        title: "CSV or PDF bank upload",
        detail: "Prefer offline? Drag in monthly bank or credit card statements anytime.",
      },
      {
        title: "Invoice forward or 5-sec log",
        detail: "Upload invoice PDFs or tap to record cash, wire, or Venmo payouts.",
      },
    ] as const,
    steps: [
      {
        stepNumber: "1",
        title: "Connect read-only or upload CSV",
        caption: "Sync Stripe, Wise, PayPal, or drop any bank CSV or invoice PDF in 60 seconds.",
        phonePreview: {
          permissionText:
            "Read-only link or instant CSV import. Finaca360 can read balances and never move money.",
        },
      },
      {
        stepNumber: "2",
        title: "Split work & chase overdue bills",
        caption: "1-tap tags clean mixed cards while polite reminders collect unpaid client invoices.",
        phonePreview: {
          monthlyIncomeLabel: "Cash in bank",
          monthlyIncomeValue: "$6,800",
          inputPlaceholder: "Reminder sent · Northline",
          fixedBillsLabel: "Your reserve + bills held",
          fixedBillsValue: "$4,320",
        },
      },
      {
        stepNumber: "3",
        title: "Pay yourself with zero tax shock",
        caption: "Set your own tax % for US, UK, AU, India, or EU rules and export clean CPA files.",
        phonePreview: {
          fixedBillsLabel: "Your reserve + bills held",
          fixedBillsValue: "$4,320",
          safeToSpendLabel: "Safe to pay yourself",
          safeToSpendValue: "$2,480",
          livePreviewLabel: "Live forecast",
        },
      },
    ] satisfies readonly HowItWorksStepCopy[],
  },
  features: {
    eyebrow: "COMPLETE V1 FUNCTIONALITY",
    heading: "Built for business cashflow, not personal grocery budgets.",
    subheading:
      "Everything included in Finaca360 to get client money into your bank faster and keep owner profit clean.",
    cards: {
      autoCapture: {
        title: "Automated late-invoice chaser",
        description:
          "Polite multi-stage email follow-ups referencing project deliverables until paid.",
        smsLabel: "Day 7",
        currencySymbol: "$",
        sampleMerchant: "Acme Studio Paid",
        sampleCategory: "Invoice #104",
        sampleAmount: "+$1,850",
      },
      voiceEntry: {
        title: "Your-choice global tax reserve",
        description:
          "Pick any % your local CPA advises (US, UK, AU, India, EU). Held before owner pay.",
        sampleTranscript: "Custom 25% reserve",
        sampleTag: "Safe · $2,480",
      },
      smartCategories: {
        title: "1-tap Work vs. Personal split",
        description: "Untangle mixed business and personal debit/credit charges in 60 seconds.",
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
        description: "Warns you weeks before a late client tightens payroll or studio rent.",
        exampleBubble: "Northline is 14d late. Polite reminder queued.",
      },
      exportBackup: {
        title: "Accountant-ready tax export",
        description: "Download clean business-only CSV, XLSX, or PDF bundles for your CPA.",
      },
    },
    checklistTitle: "Full feature list inside Finaca360 V1",
    checklistItems: [
      "Overdue invoice tracker & Day 3 / 14 / 30 auto-chasers",
      "Read-only bank sync + Stripe/Wise/PayPal & CSV/PDF import",
      "Custom tax set-aside rule (works in any country)",
      "Daily Safe-to-Pay-Yourself profit number",
      "1-tap Work vs. Personal transaction splitter",
      "Forgotten SaaS & cross-border FX fee leak alerts",
      "13-week forward cashflow runway radar",
      "One-click CSV, Excel, and PDF export for your CPA",
    ] as const,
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
        finaca: "Polite automated 3 / 14 / 30 day follow-ups",
      },
      {
        feature: "Knowing what's safe to pay yourself",
        spreadsheets: "1-hour weekend formula math",
        accounting: "Confusing P&L reports weeks later",
        finaca: "1 clear daily number after your tax % & bills",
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
        spreadsheets: "2 to 4 hrs / month",
        accounting: "Days of setup + accountant help",
        finaca: "Under 2 minutes · Read-only or CSV",
      },
      {
        feature: "Monthly cost",
        spreadsheets: "Free + hours of stress",
        accounting: "$35 to $99 / month",
        finaca: "$0 Starter · $29 / month Pro",
      },
    ] as const,
  },
  aboutSection: {
    eyebrow: "WHO WE ARE & WHAT WE SOLVE",
    heading: "Built for independent earners tired of guessing their true profit.",
    lead: "Finaca360 started after watching skilled freelancers, designers, developers, and tiny agencies earn healthy monthly revenue yet still feel stressed on tax week or awkward chasing late client bills.",
    storyParagraphs: [
      "Every tool on the market fell into two broken camps: heavy accounting platforms built for certified bookkeepers, or personal consumer budgeting apps that fail when client income arrives irregularly across borders.",
      "We are building Finaca360 openly with our Founding Beta cohort. You do not have to trust fake testimonials or hand over control of your bank: test the live tools yourself, start free, and pay $29/mo only if it recovers more than its cost.",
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
        detail: "Respectful project-aware reminders at Day 3, Day 14, and Day 30 until settled.",
      },
      {
        title: "Global tax % set-aside",
        detail: "Works across USA, UK, AU, India & EU because you choose your own reserve %.",
      },
      {
        title: "Work vs. Personal clarity",
        detail: "Untangle shared cards in 1 tap so tax prep takes minutes, not weekends.",
      },
      {
        title: "4 flexible data inputs",
        detail: "Read-only bank feed, Stripe/Wise/PayPal sync, CSV/PDF drops, or 5-sec quick entry.",
      },
    ] as const,
    roadmapTitle: "Pre-launch release plan",
    roadmapPhases: [
      {
        tag: "V1 · Founding Beta",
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
      "Read-only bank, Stripe & CSV access so Finaca360 can never initiate transfers",
      "Work and personal records stay strictly private to your workspace",
      "Zero ads, zero credit-score scraping, zero loan spam",
      "Export clean CSV/XLSX/PDF or permanently delete your account anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "Stop guessing. Get paid faster.",
    subheading: "Join early access today and lock in 3 months of Finaca360 Pro free ($87 value) at launch.",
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
    painSavedText: "Vote saved. This helps prioritize V1!",
    shareText:
      "I just joined the Finaca360 waitlist. It chases overdue client invoices automatically and shows what's safe to keep after taxes. Get 3 months Pro free:",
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
          body: "When you join our waitlist, we collect only your email address (plus optional referral/UTM context and your optional 1-tap pain vote) so we can invite you to early access and grant your 3 months of Finaca360 Pro free at launch. We do not show ads and we never sell or share your email address.",
        },
        {
          heading: "Your rights: export, opt out, or delete anytime",
          body: "Every waitlist email includes a one-click unsubscribe link. You can also contact us at finaca702@gmail.com to export or permanently delete your waitlist record at any time.",
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      subtitle: "Simple terms for the Finaca360 waitlist website.",
      sections: [
        {
          heading: "Early-access waitlist",
          body: "Finaca360 is currently in active build across web, iOS, and Android. Joining the waitlist reserves a place in our early-access waves and qualifies founding members for 3 months of Finaca360 Pro free at launch.",
        },
        {
          heading: "Product scope",
          body: "Finaca360 provides business cashflow visibility, automatic client invoice reminders, expense tagging, and fee alerts based on the accounts or statements you connect.",
        },
        {
          heading: "Not local tax filing or accounting advice",
          body: "Finaca360's tax reserve estimator holds the percentage you configure based on your country and accountant guidance. Finaca360 does not provide regulated financial, legal, local tax filing, or investment advice.",
        },
      ],
    },
  },
} as const;
