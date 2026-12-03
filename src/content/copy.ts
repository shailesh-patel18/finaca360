import { FAQ_CONTENT } from "./faq";
import { PRICING_CONTENT } from "./pricing";
import { SITE_CONFIG } from "./site";

export interface ProblemCardCopy {
  id: "proposal" | "kickoff" | "mid" | "closing";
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
    badge: "Built for solo founders, freelancers & service teams",
    heading: "From first proposal to repeat retainer in one simple link.",
    subheading:
      "Pick a ready-made template in the Finaca360 Android app, send one live link your client opens without logging in, and track every stage together from proposal and kickoff to final handoff and ongoing maintenance.",
    primaryCta: "Join early access",
    secondaryCta: "Try live client link",
    microcopy: "Free to start. Founding members get 3 months of Pro free ($89.97 USD value) at Android launch.",
    platformNote:
      "30-second setup · Client needs zero login · Works in any industry (Zero bank logins or tax setup).",
    orbControls: {
      ariaLabel: "Preview live 5-stage client lifecycle states",
      states: [
        { id: "mint", label: "1. Proposal Opened" },
        { id: "amber", label: "3. Mid-Project Live" },
        { id: "coral", label: "5. Maintenance Retainer" },
      ] as const,
    },
    mobilePreview: {
      budgetTitle: "5-Stage Client Lifecycle",
      safeToSpendLabel: "Active link",
      safeToSpendValue: "$1,500",
    },
    workspace: {
      brandTitle: "Finaca360 · Both Sides Synced",
      clientUrl: "finaca360.app/c/acme-sprint",
      lifecycleStages: ["Proposal", "Kickoff", "Mid", "Closing", "Maintenance"] as const,
      floatingBadgeTitle: "Push Alert · Maya opened Proposal (3x)",
      floatingBadgeSub: "Waiting on You: Waiting on Maya to confirm scope",
      kpiLabels: {
        stageLabel: "Active stage",
        waitingOn: "Responsibility",
        paymentRoute: "Direct pay link",
      },
      ledgerRows: [
        {
          client: "1. Proposal & Scope Template",
          meta: "Web Sprint template · 1-tap client approval ready",
          status: "Stage 1",
          amount: "Approved",
          tone: "mint",
        },
        {
          client: "2. Kickoff -> 3. Mid-Project",
          meta: "Deposit settled via Stripe · Sprint Milestone 2 of 3",
          status: "In Progress",
          amount: "66% done",
          tone: "amber",
        },
        {
          client: "4. Closing -> 5. Maintenance",
          meta: "Gated final handoff · Flips to monthly retainer mode",
          status: "Next",
          amount: "Repeats",
          tone: "neutral",
        },
      ] as const,
    },
    phoneMockup: {
      appTitle: "Finaca360",
      monthLabel: "Android Early Access",
      safeToSpendLabel: "Active Projects",
      safeToSpendValue: "5 Stages",
      salaryDayLabel: "Repeat Retainers",
      salaryDayValue: "Active",
      permissionTitle: "30-sec template builder on Android.",
      permissionBody:
        "Pick an industry template and send 1 live browser link tracking both sides.",
      allowButton: "Share to WhatsApp",
      skipButton: "Preview /c/demo",
      monthlyIncomeLabel: "Project Sprint",
      monthlyIncomeValue: "$1,500",
      fixedBillsLabel: "Client Link Status",
      fixedBillsValue: "Both sides synced",
      livePreviewLabel: "Real-time alert",
      voiceSampleText: "Template ready",
      recentItems: [
        { merchant: "Acme Studio Sprint", category: "Mid-Project", amount: "$1,500" },
        { merchant: "Northline Consulting", category: "Maintenance", amount: "$600/mo" },
      ] as const,
      orbStates: {
        mint: {
          amount: "Stage 1 · Proposal",
          activeStageIndex: 0,
          waitingOn: "Waiting on Client",
          paymentRoute: "Stripe / PayPal Ready",
          pace: "Maya viewed your Q4 Web Sprint template 3 times. Scope ready for 1-tap approval.",
          statusText: "Proposal Viewed (3x)",
          badgeAlert: "Push Alert · Maya opened Proposal 3x",
          badgeSub: "Waiting on Client · Tap to follow up on WhatsApp",
          recentMerchant: "Acme Studio Proposal",
          recentAmount: "$1,500",
        },
        amber: {
          amount: "Stage 3 · Mid-Project",
          activeStageIndex: 2,
          waitingOn: "In Progress (Creator)",
          paymentRoute: "$750 Deposit Settled",
          pace: "Kickoff checklist done. Client sees Milestone 2 progress live with zero chat spam.",
          statusText: "Mid-Project Live",
          badgeAlert: "Milestone 2 Shared · Client Updated",
          badgeSub: "Both sides see exact progress without 'any update?' texts",
          recentMerchant: "Milestone 2 Posted",
          recentAmount: "On Track",
        },
        coral: {
          amount: "Stage 5 · Maintenance",
          activeStageIndex: 4,
          waitingOn: "Repeat Retainer Active",
          paymentRoute: "$450/mo Retainer Link",
          pace: "Final closing handoff unlocked. Same link now runs monthly check-ins & requests.",
          statusText: "Ongoing Maintenance",
          badgeAlert: "Project Closed -> Maintenance Mode",
          badgeSub: "One-off buyer stays connected for ongoing requests & repeat work",
          recentMerchant: "Monthly Check-In",
          recentAmount: "$450/mo",
        },
      } as const,
    },
  },
  trustStrip: [
    { id: "private", label: "30-second template setup" },
    { id: "biometric", label: "Client needs zero login" },
    { id: "no-ads", label: "Works in any industry" },
    { id: "currency", label: "Zero bank logins or tax setup" },
  ] as const,
  problem: {
    eyebrow: "WHERE CLIENT WORK LEAKS TIME & MONEY",
    heading: "Great work gets stuck in messy handoffs.",
    subheading:
      "Most founders and freelancers do not fail inside a spreadsheet. They lose deals and repeat income in the sloppy gaps between stages.",
    cards: [
      {
        id: "proposal",
        tag: "01. PROPOSALS VANISH",
        title: "Static PDFs go silent in chats",
        description:
          "You send a price in WhatsApp or email and never know if your prospect read it or what is blocking their yes.",
      },
      {
        id: "kickoff",
        tag: "02. KICKOFFS STALL",
        title: "Onboarding gets buried in threads",
        description:
          "Client approvals, kickoff checklists, assets, and initial deposit links get scattered across three messy conversations.",
      },
      {
        id: "mid",
        tag: "03. MID-PROJECT CONFUSION",
        title: "Endless 'Hey, any update?' pings",
        description:
          "Neither side has one shared view showing what is finished, what is waiting on the client, and what ships next.",
      },
      {
        id: "closing",
        tag: "04. CLIENTS DISAPPEAR",
        title: "Zero rhythm after final closing",
        description:
          "Once final files are sent and settled, nobody sets an ongoing maintenance check-in, leaving repeat work to pure luck.",
      },
    ] satisfies readonly ProblemCardCopy[],
    closingLine: "Finaca360 runs all 5 stages on one shared link.",
  },
  liveDemo: {
    eyebrow: "INTERACTIVE DUAL-SIDE PREVIEW",
    heading: "See both sides of a live Finaca360 link.",
    subheading:
      "Click through Proposal to Maintenance from your phone and your client's browser, or explore ready-made templates across industries.",
    tabs: [
      { id: "lifecycle", label: "Creator vs. Client (5 Stages)" },
      { id: "templates", label: "Pre-Built Industry Templates" },
      { id: "unlock", label: "Closing & Maintenance Mode" },
    ] as const,
    stages: [
      {
        id: "proposal",
        num: "1",
        name: "Proposal",
        creatorTitle: "Pick template, set price & send link in 30s",
        creatorDetail:
          "Select 'Website / App Sprint' on Android, attach your own Stripe/PayPal URL, and tap Share to WhatsApp.",
        creatorAction: "Tap Share Proposal Link",
        clientBadge: "Waiting on You (Approve Scope)",
        clientTitle: "Review Sprint Scope & Choose Package",
        clientDetail:
          "Standard ($1,200) or Priority ($1,650). Approve deliverables in 1 tap right inside Chrome or Safari with zero password.",
      },
      {
        id: "kickoff",
        num: "2",
        name: "Kickoff",
        creatorTitle: "Trigger start checklist & deposit check",
        creatorDetail:
          "Finaca360 moves the shared timeline to Kickoff so your client sees exact assets needed plus your direct payment link.",
        creatorAction: "Verify Kickoff Checklist",
        clientBadge: "Waiting on You (Send Assets + Deposit)",
        clientTitle: "Kickoff Checklist & Initial Payment",
        clientDetail:
          "Upload brand folder link and settle 50% deposit via freelancer's Stripe/PayPal link to start build week.",
      },
      {
        id: "mid",
        num: "3",
        name: "Mid-Project",
        creatorTitle: "Post milestone update once for total clarity",
        creatorDetail:
          "Log 'UI Drafts Complete · Ready for Review' on Android instead of answering scattered texts across apps.",
        creatorAction: "Mark Milestone 2 Complete",
        clientBadge: "In Progress (Creator Working)",
        clientTitle: "Live Milestone Tracker (2 of 3 Complete)",
        clientDetail:
          "Preview Staging Build #2 right on the timeline and leave quick go-ahead confirmation in one click.",
      },
      {
        id: "closing",
        num: "4",
        name: "Closing",
        creatorTitle: "Attach final handoff & protect balance",
        creatorDetail:
          "Show watermarked preview status while keeping the final Google Drive or repo link gated until final payment clears.",
        creatorAction: "Tap Mark Paid & Unlock Files",
        clientBadge: "Final Preview Live · Unlock on Pay",
        clientTitle: "Final Deliverables Ready to Unlock",
        clientDetail:
          "Inspect final preview thumbnails, settle remaining balance cleanly, and unlock source files immediately.",
      },
      {
        id: "maintenance",
        num: "5",
        name: "Maintenance",
        creatorTitle: "Flip closed project into repeat retainer",
        creatorDetail:
          "With one tap after closing, turn the same client link into an ongoing monthly support & quarterly check-in hub.",
        creatorAction: "Enable Monthly Check-In Mode",
        clientBadge: "Maintenance Mode Active",
        clientTitle: "Ongoing Support, Requests & Repeat Work",
        clientDetail:
          "Client uses their saved link anytime to submit quick updates, approve add-on scopes, or renew retainers.",
      },
    ] as const,
    industryTemplates: [
      {
        id: "agency",
        industry: "Tech & Creative Agencies",
        templateName: "Website / App Sprint",
        priceLabel: "$1,500",
        stages: [
          "1. Proposal: Scope + Package tiers",
          "2. Kickoff: Brand assets + 50% deposit",
          "3. Mid: Staging review checkpoints",
          "4. Closing: Repo & Figma handoff",
          "5. Maintenance: Monthly updates retainer",
        ],
      },
      {
        id: "consulting",
        industry: "Consultants & Advisors",
        templateName: "Strategy & Audit Package",
        priceLabel: "$950",
        stages: [
          "1. Proposal: Audit outcomes + timeline",
          "2. Kickoff: Questionnaire + kickoff payment",
          "3. Mid: Draft findings workshop",
          "4. Closing: Final PDF playbook unlock",
          "5. Maintenance: Quarterly advisory check-in",
        ],
      },
      {
        id: "events",
        industry: "Events & Hospitality",
        templateName: "Custom Event / Booking Package",
        priceLabel: "$2,400",
        stages: [
          "1. Proposal: Event package quote",
          "2. Kickoff: Booking hold + date lock",
          "3. Mid: Run-of-show & vendor lock",
          "4. Closing: Event delivery & final balance",
          "5. Maintenance: Annual repeat booking invite",
        ],
      },
      {
        id: "coaching",
        industry: "Coaching & Education",
        templateName: "Cohort / Custom Training",
        priceLabel: "$800",
        stages: [
          "1. Proposal: Syllabus & seat goals",
          "2. Kickoff: Seat confirmation & schedule",
          "3. Mid: Module milestones & feedback",
          "4. Closing: Final recording & toolkit unlock",
          "5. Maintenance: Alumni check-in & upsell",
        ],
      },
    ] as const,
  },
  howItWorks: {
    eyebrow: "ONE SHARED TIMELINE · FIVE CLEAR STAGES",
    heading: "Proposal to Maintenance without switching apps.",
    subheading:
      "You create and update projects from the Finaca360 Android app in 30 seconds. Your client tracks everything on a single zero-login link.",
    fiveStages: [
      {
        num: "1",
        stage: "Proposal",
        creator: "Pick a pre-built template, add price & pay link, and send.",
        client: "Clean scope overview + 1-tap approval on mobile.",
      },
      {
        num: "2",
        stage: "Kickoff",
        creator: "Share onboarding checklist and initial deposit link.",
        client: "Clear 'Waiting on You' vs. 'In Progress' status.",
      },
      {
        num: "3",
        stage: "Mid-Project",
        creator: "Post milestone updates & revision checkpoints fast.",
        client: "Live progress tracker with zero 'any update?' chats.",
      },
      {
        num: "4",
        stage: "Closing",
        creator: "Attach final deliverables & settlement link safely.",
        client: "Preview state while open; instant download on pay.",
      },
      {
        num: "5",
        stage: "Maintenance",
        creator: "Flip closed deal into ongoing check-ins or retainer.",
        client: "Permanent hub for updates, support & repeat work.",
      },
    ] as const,
    steps: [
      {
        stepNumber: "1",
        title: "Launch from a template",
        caption: "Choose a ready-made flow for your industry and share on WhatsApp or email in 30s.",
        phonePreview: {
          permissionText:
            "Pre-built 5-stage templates customize scope, milestones, and payment links fast.",
        },
      },
      {
        stepNumber: "2",
        title: "Track both sides live",
        caption: "Bot-safe alerts show client opens; timeline makes 'Waiting on You' obvious.",
        phonePreview: {
          monthlyIncomeLabel: "Shared Timeline",
          monthlyIncomeValue: "Mid-Project",
          inputPlaceholder: "Milestone 2 approved",
          fixedBillsLabel: "Client Side",
          fixedBillsValue: "Waiting on Review",
        },
      },
      {
        stepNumber: "3",
        title: "Unlock close & keep retainer",
        caption: "Gate final files until settled, then keep the same link open for ongoing support.",
        phonePreview: {
          fixedBillsLabel: "Closing Balance",
          fixedBillsValue: "Paid in full",
          safeToSpendLabel: "Retainer Status",
          safeToSpendValue: "Maintenance",
          livePreviewLabel: "Link synced",
        },
      },
    ] satisfies readonly HowItWorksStepCopy[],
  },
  features: {
    eyebrow: "CROSS-INDUSTRY TEMPLATES & LIFECYCLE TOOLS",
    heading: "Start with a template built for how you work.",
    subheading:
      "Works across tech agencies, consultants, event organizers, coaches, and solo operators without bank logins or tax software.",
    cards: {
      autoCapture: {
        title: "5-stage shared timeline",
        description:
          "Proposal, Kickoff, Mid-Project, Closing, and Maintenance visible cleanly to both sides.",
        smsLabel: "Live Link",
        currencySymbol: "5",
        sampleMerchant: "Proposal -> Maintenance",
        sampleCategory: "Zero client login",
        sampleAmount: "360° Flow",
      },
      voiceEntry: {
        title: "Bot-filtered open push alerts",
        description:
          "Ignores WhatsApp & Slack link crawlers so alerts fire only on real client views.",
        sampleTranscript: "Maya opened Proposal",
        sampleTag: "3 real views",
      },
      smartCategories: {
        title: "Clear 'Waiting on You' clarity",
        description: "Ends ghosting by showing exactly whose turn is next at each transition.",
        chips: ["Proposal", "Kickoff", "Mid", "Closing"] as const,
      },
      budgets: {
        title: "Pay-to-unlock closing handoff",
        description:
          "Share preview files safely first; reveal final Google Drive or ZIP URL on settlement.",
        previewLabel: "Closing Vault",
        previewSummary: "Gated on server",
      },
      insights: {
        title: "Post-close Maintenance mode",
        description: "Turn completed projects into recurring monthly support & repeat bookings.",
        exampleBubble: "Project closed! Ready to turn on quarterly check-in?",
      },
      exportBackup: {
        title: "Your own payment stack",
        description: "Paste Stripe, PayPal, Wise, Razorpay, or direct transfer links in 1 tap.",
      },
    },
    checklistTitle: "Ready-made industry templates + Android V1 features",
    checklistItems: [
      "Tech & Creative: Website / App Sprint template",
      "Consulting: Strategy & Audit Package template",
      "Events & Hospitality: Custom Booking Package template",
      "Coaching & Education: Cohort / Training template",
      "Both-side 'Waiting on You' vs. 'In Progress' tracker",
      "Zero client app download or portal passwords",
      "Server-gated final handoff until marked Paid",
      "1-tap Closing to Ongoing Maintenance mode switch",
    ] as const,
  },
  comparison: {
    eyebrow: "WHY FINACA360 WINS",
    heading: "Not a bloated CRM. Not accounting software.",
    subheading:
      "Just the cleanest way to guide clients from first 'Yes' through final delivery and ongoing maintenance on one link.",
    rows: [
      {
        feature: "Full project lifecycle (Proposal to Maintenance)",
        spreadsheets: "Lost across WhatsApp, Docs & Drive",
        accounting: "Siloed proposals vs. heavy tasks",
        finaca: "5 clear stages on 1 shared timeline",
      },
      {
        feature: "Tracking both sides ('Waiting on You')",
        spreadsheets: "Constant 'Hey, any update?' pings",
        accounting: "Forces client into portal logins",
        finaca: "Instant browser view with zero login",
      },
      {
        feature: "Protects closing files & handoffs",
        spreadsheets: "Send Drive links purely on trust",
        accounting: "Clunky attachments after email",
        finaca: "Server-hidden link until marked Paid",
      },
      {
        feature: "Repeat retainers after closing",
        spreadsheets: "Forgotten after project ends",
        accounting: "Starts a brand-new deal from scratch",
        finaca: "1-tap switch into Maintenance mode",
      },
      {
        feature: "Bank APIs, KYC or local tax setup",
        spreadsheets: "Manual",
        accounting: "Heavy compliance & gateway setup",
        finaca: "Zero (routes to your own pay link)",
      },
      {
        feature: "Monthly cost",
        spreadsheets: "Free + lost deals & repeat clients",
        accounting: "$50 to $99 / month",
        finaca: "$0 Starter · $29.99 USD / month Pro",
      },
    ] as const,
  },
  aboutSection: {
    eyebrow: "WHO WE ARE & OUR 1,000-REQUEST LAUNCH GOAL",
    heading: "Built to end client chaos from proposal to repeat business.",
    lead: "Finaca360 started with one observation: skilled founders and freelancers across every industry lose deals and repeat retainers not because of bad work, but because client communication falls apart between stages.",
    storyParagraphs: [
      "Heavy desktop CRMs demand hours of setup just to send a simple scope, while consumer finance trackers pull you into Open Banking passwords and regional tax rules.",
      "We are validating this clean 5-stage Proposal-to-Maintenance workflow first with our early-access waitlist. Once 1,000 founders and freelancers request early access, we move immediately into building and shipping the dedicated Finaca360 Android app.",
    ],
    founderCard: {
      name: "Shailesh Patel",
      role: "Founder & Product Builder · Finaca360",
      avatarSrc: "/images/shailesh-patel.jpg",
      avatarAlt: "Portrait of Shailesh Patel, Founder of Finaca360",
      linkedinUrl: "https://www.linkedin.com/in/shailesh-patel-3102bb277",
      note: "\"You shouldn't need an accounting suite or a clunky CRM just to take a client cleanly from Proposal, through Kickoff and Closing, into an ongoing repeat relationship.\"",
    },
    whatWeSolveTitle: "What V1 keeps ultra-simple",
    solvedItems: [
      {
        title: "5 fixed, clear stages",
        detail: "Proposal, Kickoff, Mid-Project, Closing, and Maintenance without Kanban clutter.",
      },
      {
        title: "Both sides aligned",
        detail: "Clients see 'Waiting on You' vs. 'In Progress' in any browser with zero login.",
      },
      {
        title: "Any-industry templates",
        detail: "Launch customized client scopes for tech, consulting, events, or coaching in 30s.",
      },
      {
        title: "Zero bank or tax setup",
        detail: "Use your existing Stripe, PayPal, Wise, Razorpay, or transfer link anytime.",
      },
    ] as const,
    roadmapTitle: "Validation & Android release plan",
    roadmapPhases: [
      {
        tag: "Now · 1,000 Waitlist Goal",
        items: "Interactive 5-stage /c/demo preview live today. Gathering 1,000 early-access requests across industries.",
      },
      {
        tag: "Next · Dedicated Android App",
        items: "Android lifecycle manager, pre-built industry templates, live push open alerts, and gated deliverable links.",
      },
    ] as const,
  },
  privacy: {
    eyebrow: "ZERO COMPLEXITY BY DESIGN",
    heading: "No bank logins. No tax software. Zero bloat.",
    bullets: [
      "No Open Banking passwords or financial account scraping ever",
      "Use your own Stripe, PayPal, Wise, Razorpay, or bank transfer link",
      "Locked final closing deliverables stay server-hidden until marked Paid",
      "Waitlist emails used solely for early access and deletable anytime",
    ] as const,
    ctaLabel: "Read our privacy promise",
    ctaHref: "/privacy",
  },
  finalCta: {
    heading: "One link from 'Yes' to 'Repeat Buyer'.",
    subheading:
      "Request Android early access today and lock in 3 months of Pro free ($89.97 USD value) in our 1,000-signup launch wave.",
    inputPlaceholder: "Enter your email for Android early access",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Zero bank logins. Any industry. Unsubscribe anytime.",
    phonePreview: {
      monthlyIncomeLabel: "Active Lifecycle",
      monthlyIncomeValue: "5 Stages",
      safeToSpendLabel: "Post-Close Mode",
      safeToSpendValue: "Maintenance",
    },
  },
  successModal: {
    title: "You're on the Android early-access list!",
    body: "You helped push Finaca360 closer to our 1,000-request Android build milestone. Your 3 months of Pro free is reserved.",
    primaryCta: "Share referral link",
    secondaryCta: "Done",
    copiedFeedback: "Copied!",
    painQuestion: "Quick 1-tap vote: Which stage hurts most in your client work?",
    painOptions: [
      { id: "proposal-to-close", label: "Proposal -> Kickoff delays" },
      { id: "client-updates", label: "Mid-project client updates" },
      { id: "unpaid-files", label: "Closing & unpaid deliverables" },
      { id: "repeat-retainers", label: "Keeping repeat retainers" },
    ] as const,
    painSavedText: "Vote saved. This shapes Android V1!",
    shareText:
      "I just requested early access to Finaca360, an upcoming Android app that tracks projects from Proposal to Kickoff, Closing & Maintenance on 1 zero-login link:",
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
    body: "Request early access for the Android app. Run Proposal, Kickoff, Mid-Project, Closing & Maintenance on one simple client link.",
    inputPlaceholder: "Enter your email",
    inputLabel: "Email address",
    buttonLabel: "Join early access",
    microcopy: "Zero bank logins · Any industry · Unsubscribe anytime.",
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
          body: "Finaca360 never connects to Open Banking APIs, scrapes messages, or holds client money. Shared links route clients directly to your own Stripe, PayPal, Wise, Razorpay, or transfer instructions.",
        },
        {
          heading: "Waitlist email collection",
          body: "When you request early access, we collect only your email address (plus optional referral/UTM context and your optional 1-tap stage vote) so we can invite you when the Android app ships and apply your 3 months of Pro free. We never sell or share your email.",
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
          body: "Finaca360 is collecting founding early-access requests prior to dedicated Android development (planned once 1,000 requests are reached). Founding members qualify for 3 months of Pro free at launch.",
        },
        {
          heading: "Product scope",
          body: "Finaca360 provides pre-built client lifecycle templates, shared 5-stage progress tracking, approval prompts, gated deliverable previews, and maintenance check-in views.",
        },
        {
          heading: "Not legal, e-sign, tax, or financial advice",
          body: "Finaca360 scope confirmations and stage links are workflow productivity tools and do not constitute formal legal contracts, e-sign compliance services, tax advice, or payment processing.",
        },
      ],
    },
  },
} as const;
