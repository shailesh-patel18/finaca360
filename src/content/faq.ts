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
      id: "what-are-5-stages",
      question: "How does the 5-stage client lifecycle work from start to finish?",
      answer:
        "Every project moves along one clear 360-degree track visible to both sides: 1. Proposal (template + scope approval), 2. Kickoff (deposit link + start checklist), 3. Mid-Project (milestone progress updates), 4. Closing (pay-to-unlock final deliverables), and 5. Maintenance (ongoing support, requests, and repeat retainers).",
    },
    {
      id: "what-industries",
      question: "Can founders and freelancers in any industry use Finaca360?",
      answer:
        "Yes. Finaca360 includes ready-made templates for web & software agencies, consultants, event planners, coaching & training cohorts, videographers, and service contractors. Customize any milestone or scope step in 30 seconds.",
    },
    {
      id: "client-app-required",
      question: "Do my clients need to install an app or create an account?",
      answer:
        "Never. You manage projects inside the Finaca360 Android app, while your client opens one clean browser link (like finaca360.app/c/project) to approve proposals, see what is waiting on them, pay directly, and stay connected for ongoing maintenance with zero login.",
    },
    {
      id: "bank-or-tax",
      question: "Do I have to connect a bank account or configure local taxes?",
      answer:
        "No. Finaca360 stays simple by design: zero Open Banking logins, zero tax software clutter, and zero legal compliance bloat. Paste your own Stripe, PayPal, Wise, Razorpay, or transfer link right inside any project stage.",
    },
    {
      id: "how-closing-and-maintenance-work",
      question: "How do Closing and Maintenance help me earn repeat business?",
      answer:
        "At Closing, preview files stay safe until settlement. Right after Closing, you flip the exact same client link into Maintenance mode so clients have a permanent place to send follow-up requests, book check-ins, and hire you again.",
    },
    {
      id: "why-pay-pro",
      question: "Why pay $29.99 USD/month when WhatsApp, PDFs, and Google Drive are free?",
      answer:
        "Free tools lose proposals in chats, create endless 'any update?' messages mid-project, leave final files exposed, and let past clients forget you after closing. Closing just one extra project or keeping one $1,000 retainer client covers years of Pro.",
    },
    {
      id: "when-android-launch",
      question: "When does the Finaca360 Android app launch?",
      answer:
        "This website collects founding early-access requests first. Once we cross our 1,000-request milestone across industries, we move immediately into shipping the Android app and onboarding waitlist members in waves.",
    },
    {
      id: "privacy-and-opt-out",
      question: "What do you do with my waitlist email?",
      answer:
        "We email you solely about early access and your 3 months of Pro free reward. Unsubscribe with one click anytime or write finaca702@gmail.com to delete your record.",
    },
  ],
};
