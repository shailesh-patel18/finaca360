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
    badge: "Android App Early Access · Zero Bank Connections",
    heading: "Send 1 link. Get approved, paid, and protected.",
    subheading:
      "Finaca360 is an upcoming Android app for freelancers and small teams. Create a 30-second deal link from your phone, get live alerts when clients open it, route to your own Stripe or PayPal link, and unlock final files only after payment.",
    primaryCta: "Join early access",
    secondaryCta: "Try live client link",
    microcopy: "Free to start. Founding members get 3 months of Pro free ($57 value) at Android launch.",
    platformNote:
      "Separate Android app for you (launching after 1,000 early-access requests). Clients open instant browser links with zero login.",
    orbControls: {
      ariaLabel: "Preview live Android & Client Link workflow states",
      states: [
        { id: "mint", label: "1. Link Opened (3x)" },
        { id: "amber", label: "2. Deposit Paid" },
        { id: "coral", label: "3. Files Unlocked" },
      ] as const,
    },
    mobilePreview: {
      budgetTitle: "Android Deal Hub",
      safeToSpendLabel: "Active deal",
      safeToSpendValue: "$1,500",
    },
    workspace: {
      brandTitle: "Finaca360 Android + Client Link",
      clientUrl: "finaca360.app/c/acme-sprint",
      sources: ["Android App", "Zero Client Login", "WhatsApp Share"] as const,
      floatingBadgeTitle: "Push Alert · Maya opened Acme Sprint 3x",
      floatingBadgeSub: "Filtered link-preview bots · Tap to message on WhatsApp",
      kpiLabels: {
        dealValue: "Project value",
        deposit: "Upfront deposit",
        linkViews: "Verified views",
        deliverableState: "Final files",
      },
      ledgerRows: [
        {
          client: "Scope: Q4 Brand & Webflow Sprint",
          meta: "Approved by Maya · 3 verified mobile views",
          status: "Approved",
          amount: "$1,500",
          tone: "mint",
        },
        {
          client: "Payment Link: Own Stripe / PayPal URL",
          meta: "50% upfront due · Routes straight to your account",
          status: "Direct Pay",
          amount: "$750 due",
          tone: "amber",
        },
        {
          client: "Deliverable: Figma + Production ZIP",
          meta: "Preview shown · Final URL gated until marked paid",
          status: "Locked",
          amount: "Protected",
          tone: "neutral",
        },
      ] as const,
    },
    phoneMockup: {
      appTitle: "Finaca360",
      monthLabel: "Android Early Access",
      safeToSpendLabel: "Pending deals",
      safeToSpendValue: "$2,850",
      salaryDayLabel: "Ready to unlock",
      salaryDayValue: "2 projects",
      permissionTitle: "30-sec link builder on Android.",
      permissionBody:
        "Pick a scope template or speak a 15-sec voice note. Clients open 1 link in any browser.",
      allowButton: "Share to WhatsApp",
      skipButton: "Preview /c/demo",
      monthlyIncomeLabel: "Client Quote",
      monthlyIncomeValue: "$1,500",
      fixedBillsLabel: "Deliverable Status",
      fixedBillsValue: "Locked until paid",
      livePreviewLabel: "Real-time alert",
      voiceSampleText: "15s voice scope ready",
      recentItems: [
        { merchant: "Acme Studio Sprint", category: "Opened 3x", amount: "$1,500" },
        { merchant: "Northline UI Audit", category: "Deposit Paid", amount: "$950" },
      ] as const,
      orbStates: {
        mint: {
          amount: "$1,500",
          deposit: "$750 upfront",
          views: "3 real views",
          deliverable: "Locked",
          pace: "Maya viewed your scope 3 times on mobile. Polite WhatsApp follow-up ready.",
          statusText: "Client Viewing Live",
          badgeAlert: "Push Alert · Maya opened Acme Sprint 3x",
          badgeSub: "Bot crawlers ignored · Tap to follow up on WhatsApp",
          recentMerchant: "Acme Studio Sprint",
          recentAmount: "$1,500",
        },
        amber: {
          amount: "$750",
          deposit: "$750 received",
          views: "Scope approved",
          deliverable: "Preview Only",
          pace: "Client paid deposit via your Stripe link. Work started cleanly.",
          statusText: "Deposit Paid",
          badgeAlert: "Deposit Confirmed · Project Underway",
          badgeSub: "Upload final Drive or ZIP link safely when ready",
          recentMerchant: "Upfront Deposit Paid",
          recentAmount: "+$750",
        },
        coral: {
          amount: "$1,500",
          deposit: "Paid in full",
          views: "100% settled",
          deliverable: "Unlocked",
          pace: "You tapped Mark as Paid on Android. Final deliverables revealed to client.",
          statusText: "Paid & Unlocked",
          badgeAlert: "Final Files Unlocked for Acme Studio",
          badgeSub: "Drive & ZIP download unlocked automatically",
          recentMerchant: "Final Balance Settled",
          recentAmount: "Unlocked",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "Android app + instant client web link" },
    { id: "biometric", label: "Your own Stripe, PayPal, Wise or UPI" },
    { id: "no-ads", label: "Zero bank logins or tax setup" },
    { id: "currency", label: "Final files gated until paid" },
  ] as const,
  problem: {
    eyebrow: "WHY FREELANCERS LOSE DEALS & TIME",
    heading: "Boring PDFs get ghosted. Unpaid files get chased for weeks.",
    subheading:
      "You do not need a complicated desktop CRM or bank syncing. You need a 30-second mobile flow that turns chats into approved, paid projects.",
    cards: [
      {
        id: "typing",
        tag: "01. BLIND FOLLOW-UPS",
        title: "Sending quotes with zero idea who read them",
        description:
          "You send a price in WhatsApp or email, hear silence for days, and guess whether to follow up or move on.",
      },
      {
        id: "charts",
        tag: "02. DELIVERING ON TRUST",
        title: "Handing over Google Drive links before final pay",
        description:
          "Clients download finished files immediately, then delay the final invoice for 30 to 60 days while you chase politely.",
      },
      {
        id: "clutter",
        tag: "03. BLOATED CRMs",
        title: "Desktop tools built for agencies with admins",
        description:
          "HoneyBook, Dubsado, and Bonsai force hours of pipeline setup, tax fields, and client portal logins on solo operators.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca360 fixes all three from your Android phone.",
  },
  liveDemo: {
    eyebrow: "TEST THE CONCEPT LIVE",
    heading: "Build a client link & see how Finaca360 unlocks paid files.",
    subheading:
      "Preview the 30-second Android builder, bot-safe open alerts, and server-gated file unlock. You can also open the real /c/demo browser link.",
    tabs: [
      { id: "calculator", label: "30-Sec Link Builder" },
      { id: "chaser", label: "Bot-Safe Alerts & Follow-Ups" },
      { id: "splitter", label: "Pay-to-Unlock File Gate" },
    ] as const,
    sampleInvoices: [
      {
        id: "acme",
        client: "Acme Studio",
        contactName: "Maya",
        projectTitle: "Q4 Brand & Webflow Sprint",
        dueDate: "Due Nov 18",
        invoiceNo: "#104",
        amount: 1500,
      },
      {
        id: "northline",
        client: "Northline Co.",
        contactName: "Jordan",
        projectTitle: "Mobile Onboarding UI Audit",
        dueDate: "Due Nov 12",
        invoiceNo: "#109",
        amount: 950,
      },
    ] as const,
    chaserStages: [
      {
        id: "day3",
        label: "Real Open Alert · Hot Quote",
        subject: "Quick question on {{project}} ({{amount}})",
        toneBadge: "WhatsApp / 1-Tap",
        body: "Hey {{contact}}, just checking in since you checked the {{project}} link today. Want to lock in the Standard package or hop on a 5-min call to tweak scope before Monday?",
      },
      {
        id: "day14",
        label: "Day 3 · Deposit Check-In",
        subject: "Ready to kick off {{project}} ({{inv}})",
        toneBadge: "Polite Email",
        body: "Hi {{contact}},\n\nExcited to get started on {{project}} for {{client}}. The direct link below still holds your approved scope and {{amount}} payment option.\n\nOnce settled, I can kick off Milestone 1 right away.\n\nBest,\nShailesh",
      },
      {
        id: "day30",
        label: "Final Delivery · Unlock Ready",
        subject: "{{project}} preview is ready to unlock ({{inv}})",
        toneBadge: "Unlock Trigger",
        body: "Hi {{contact}},\n\nEverything for {{project}} is wrapped! Preview screenshots are live inside your link below. As soon as the final {{amount}} transfer goes through, tap or reply and the full Figma + source ZIP unlocks immediately.\n\nThanks for an awesome sprint!",
      },
    ] as const,
  },
  howItWorks: {
    eyebrow: "HOW THE ANDROID APP WORKS",
    heading: "4 simple steps from WhatsApp chat to unlocked delivery.",
    subheading:
      "Built for speed on your Android phone, while clients view everything in a clean browser link with zero app install.",
    dataMethods: [
      {
        title: "Speak or pick a scope template",
        detail: "15-sec voice note or saved template fills scope, milestones & price cleanly.",
      },
      {
        title: "Attach your own payment URL",
        detail: "Paste Stripe, PayPal, Wise, Razorpay or manual bank details once.",
      },
      {
        title: "Send 1 browser link on WhatsApp",
        detail: "Clients open finaca360.app/c/deal in Chrome/Safari with zero login.",
      },
      {
        title: "Tap Mark Paid to unlock files",
        detail: "Live push alerts tell you when they open; final Drive/ZIP unlocks on pay.",
      },
    ] as const,
    steps: [
      {
        stepNumber: "1",
        title: "Create link in 30 seconds",
        caption: "Choose a saved template or dictate a 15-sec voice note right after a call.",
        phonePreview: {
          permissionText:
            "Client link ready in 30s. Uses your existing Stripe, PayPal, Wise or UPI link.",
        },
      },
      {
        stepNumber: "2",
        title: "Get live bot-safe open alerts",
        caption: "Finaca360 ignores link-preview bots and pings Android only on real client views.",
        phonePreview: {
          monthlyIncomeLabel: "Verified Alert",
          monthlyIncomeValue: "Opened 3x",
          inputPlaceholder: "1-tap WhatsApp follow-up",
          fixedBillsLabel: "Client Package",
          fixedBillsValue: "$1,500",
        },
      },
      {
        stepNumber: "3",
        title: "Mark Paid & unlock deliverables",
        caption: "Client sees preview first; final Drive or Figma URL unlocks when you mark Paid.",
        phonePreview: {
          fixedBillsLabel: "Payment Status",
          fixedBillsValue: "Paid in full",
          safeToSpendLabel: "Final Deliverable",
          safeToSpendValue: "Unlocked",
          livePreviewLabel: "Link active",
        },
      },
    ] satisfies readonly HowItWorksStepCopy[],
  },
  features: {
    eyebrow: "ANDROID V1 FUNCTIONALITY",
    heading: "Zero bank APIs. Zero tax bloat. Pure deal speed.",
    subheading:
      "Everything planned for Finaca360 Android V1 once early-access requests cross 1,000 freelancers and small agencies.",
    cards: {
      autoCapture: {
        title: "30-second client deal link",
        description:
          "One clean mobile browser page holding scope, package choice, and your pay link.",
        smsLabel: "WhatsApp",
        currencySymbol: "$",
        sampleMerchant: "Acme Sprint Approved",
        sampleCategory: "Zero client login",
        sampleAmount: "$1,500",
      },
      voiceEntry: {
        title: "Bot-filtered open push alerts",
        description:
          "Ignores WhatsApp & Slack link crawlers so alerts fire only on real human views.",
        sampleTranscript: "Real browser verified",
        sampleTag: "Opened 3x",
      },
      smartCategories: {
        title: "Pay-to-unlock file delivery",
        description: "Show preview thumbnails first; reveal final download link after paid.",
        chips: ["Preview", "Approved", "Paid", "Unlocked"] as const,
      },
      budgets: {
        title: "15s voice-to-scope builder",
        description:
          "Speak your deliverables after a client call and turn it into clean scope items.",
        previewLabel: "Voice format",
        previewSummary: "Ready in 15s",
      },
      insights: {
        title: "1-tap WhatsApp & email nudges",
        description: "Pre-filled wa.me check-ins plus optional automated Day 3/14/30 emails.",
        exampleBubble: "Maya read your link 3x. Send 1-tap WhatsApp check-in?",
      },
      exportBackup: {
        title: "Reusable scopes & pay links",
        description: "Save project packages and default Stripe/PayPal/Wise URLs once.",
      },
    },
    checklistTitle: "Complete Android V1 build checklist",
    checklistItems: [
      "30-second client deal & scope link builder",
      "Optional 15-sec voice-to-scope formatter",
      "Bot-safe real client open push alerts",
      "Server-gated final deliverable lock & unlock",
      "Direct routing to your own Stripe/PayPal/Wise/UPI",
      "Zero client login or app download required",
      "1-tap wa.me WhatsApp message & email follow-ups",
      "Reusable project package templates",
    ] as const,
  },
  comparison: {
    eyebrow: "FINACA360 VS. THE OLD WAY",
    heading: "Faster than desktop CRMs. Safer than Google Drive.",
    subheading:
      "Stop juggling messy WhatsApp chats or paying $36/mo for heavy desktop pipelines you barely open.",
    rows: [
      {
        feature: "Setup time before sending first quote",
        spreadsheets: "15 mins copying docs & links",
        accounting: "Hours configuring pipelines & taxes",
        finaca: "30 seconds on your Android phone",
      },
      {
        feature: "Protects unpaid final deliverables",
        spreadsheets: "None (sent Drive link on trust)",
        accounting: "Rare or buried in desktop portals",
        finaca: "Server-hidden URL until marked Paid",
      },
      {
        feature: "Live alerts when client opens quote",
        spreadsheets: "Zero visibility on WhatsApp/PDF",
        accounting: "Email open only (delayed)",
        finaca: "Instant bot-filtered Android push alert",
      },
      {
        feature: "Client experience",
        spreadsheets: "Multiple PDFs, chats & separate links",
        accounting: "Often asks client for portal login",
        finaca: "1 mobile browser link, zero login",
      },
      {
        feature: "Bank APIs, KYC or local tax setup",
        spreadsheets: "Manual",
        accounting: "Heavy gateway & tax rules",
        finaca: "Zero (routes straight to your own link)",
      },
      {
        feature: "Monthly cost",
        spreadsheets: "Free + lost deals & unpaid work",
        accounting: "$25 to $49 / month",
        finaca: "$0 Starter · $19 / month Pro",
      },
    ] as const,
  },
  aboutSection: {
    eyebrow: "WHO WE ARE & OUR 1,000-SIGNUP LAUNCH PLAN",
    heading: "Validating simple, fast tools before writing bloated code.",
    lead: "Finaca360 started with one honest rule: freelancers should never lose money handing over unpaid files or waiting blind after sending a quote in WhatsApp.",
    storyParagraphs: [
      "Desktop CRMs like HoneyBook and Bonsai overload solo operators with pipelines, tax engines, and complex portals. Meanwhile, free WhatsApp chats give zero open tracking and leave finished deliverables unprotected.",
      "We are validating demand first with this pre-launch waitlist. Once 1,000 freelancers and small agencies request early access, we move immediately into shipping the dedicated Finaca360 Android app and live client link platform.",
    ],
    founderCard: {
      name: "Shailesh Patel",
      role: "Founder & Product Builder · Finaca360",
      avatarSrc: "/images/shailesh-patel.jpg",
      avatarAlt: "Portrait of Shailesh Patel, Founder of Finaca360",
      linkedinUrl: "https://www.linkedin.com/in/shailesh-patel-3102bb277",
      note: "\"We deliberately cut bank logins, tax math, and legal clutter so you can send a clean quote, see when your client opens it, and unlock final files on payment in 30 seconds.\"",
    },
    whatWeSolveTitle: "What V1 ships with",
    solvedItems: [
      {
        title: "Protected file handoff",
        detail: "Preview images first; final Google Drive or ZIP link reveals after paid.",
      },
      {
        title: "Bot-safe live open alerts",
        detail: "Real-time Android push alerts ignore WhatsApp/Slack preview bots.",
      },
      {
        title: "Zero client login barrier",
        detail: "Clients approve scope & click pay in any mobile browser in seconds.",
      },
      {
        title: "Keep 100% of your pay stack",
        detail: "Uses your own Stripe, PayPal, Wise, Razorpay, or UPI URL directly.",
      },
    ] as const,
    roadmapTitle: "Validation & release milestone",
    roadmapPhases: [
      {
        tag: "Now · 1,000 Waitlist Goal",
        items: "Interactive /c/demo preview live today. Gathering 1,000 founding Android requests & feature votes.",
      },
      {
        tag: "Next · Android App + /c/[slug]",
        items: "4-screen Android app with Expo push alerts, 15s voice-to-scope, templates, and server-gated deliverables.",
      },
    ] as const,
  },
  privacy: {
    eyebrow: "SIMPLE BY DESIGN",
    heading: "Zero bank logins. Zero money touched.",
    bullets: [
      "No Open Banking passwords or account scraping needed",
      "Payments go directly to your existing Stripe, PayPal, Wise, or bank link",
      "Final deliverable URLs stay hidden server-side until marked Paid",
      "Waitlist emails used only for Android early access and deleteable anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "Help unlock the Finaca360 Android launch.",
    subheading:
      "Request early access today and lock in 3 months of Pro free ($57 value) when our 1,000-signup wave opens.",
    inputPlaceholder: "Enter your email for Android early access",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Zero spam. Built for Android first. Unsubscribe anytime.",
    phonePreview: {
      monthlyIncomeLabel: "Acme Sprint Approved",
      monthlyIncomeValue: "$1,500",
      safeToSpendLabel: "Final Deliverables",
      safeToSpendValue: "Unlocked",
    },
  },
  successModal: {
    title: "You're on the Android early-access list!",
    body: "You helped push Finaca360 closer to our 1,000-request Android build milestone. Your 3 months of Pro free is reserved.",
    primaryCta: "Share referral link",
    secondaryCta: "Done",
    copiedFeedback: "Copied!",
    painQuestion: "Quick 1-tap vote: Which feature matters most to you in V1?",
    painOptions: [
      { id: "unpaid-files", label: "Pay-to-unlock file delivery" },
      { id: "ghosted-quotes", label: "Live client open push alerts" },
      { id: "crm-bloat", label: "30-sec mobile link builder" },
      { id: "whatsapp-chaos", label: "1-tap WhatsApp follow-ups" },
    ] as const,
    painSavedText: "Vote saved. This helps prioritize the Android build!",
    shareText:
      "I just requested early access to Finaca360, an upcoming Android app that lets freelancers send 30-sec deal links, get real client open alerts, and lock final files until paid:",
    shareTitle: "Join me on the Finaca360 Android waitlist",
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
    body: "Request early access for the Android app. Send 30-sec deal links, get real client open alerts, and lock final files until paid.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Zero bank logins · Zero spam · Unsubscribe anytime.",
  },
  legal: {
    backHomeLabel: "Back to Finaca360",
    lastUpdated: "Updated December 2026",
    privacy: {
      title: "Privacy Promise & Policy",
      subtitle: "How Finaca360 handles your waitlist email and pre-launch privacy.",
      sections: [
        {
          heading: "Zero bank logins and zero payment holding",
          body: "Finaca360 does not connect to your bank accounts, scrape messages, or hold client funds. Deal links route clients directly to your own existing Stripe, PayPal, Wise, Razorpay, or bank transfer instructions.",
        },
        {
          heading: "Waitlist email collection",
          body: "When you request early access, we collect only your email address (plus optional referral/UTM context and your optional 1-tap feature vote) so we can invite you when the Android app ships and apply your 3 months of Pro free. We never sell or share your email.",
        },
        {
          heading: "Your rights: export, opt out, or delete anytime",
          body: "Every waitlist email includes a one-click unsubscribe link. You can also contact us at finaca702@gmail.com to export or permanently delete your waitlist record at any time.",
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      subtitle: "Simple pre-launch terms for the Finaca360 Android waitlist.",
      sections: [
        {
          heading: "Early-access validation waitlist",
          body: "Finaca360 is currently collecting early-access requests prior to full Android app development (targeted once the 1,000-signup validation wave completes). Founding members qualify for 3 months of Pro free at launch.",
        },
        {
          heading: "Product scope",
          body: "Finaca360 streamlines project deal links, client scope approval, open notifications, payment link routing, and gated deliverable access.",
        },
        {
          heading: "No legal, e-sign, or financial advice",
          body: "Finaca360 scope confirmations are workflow tools for freelancer projects and do not constitute formal legal contracts, tax calculations, or regulated financial services.",
        },
      ],
    },
  },
} as const;
