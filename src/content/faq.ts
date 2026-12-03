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
      id: "client-app-required",
      question: "Do my clients need to install an app or create a login?",
      answer:
        "No. You build and manage deals inside the Finaca360 Android app, and your client opens a fast mobile browser link (like finaca360.app/c/project) to view the scope, approve, pay, and unlock files with zero login.",
    },
    {
      id: "bank-or-tax",
      question: "Do I need to connect my bank account or set up local taxes?",
      answer:
        "Never. Finaca360 never connects to bank APIs, never holds your money, and does not calculate country taxes. You simply paste your own Stripe, PayPal, Wise, Razorpay, or bank transfer link directly into the deal.",
    },
    {
      id: "how-unlock-works",
      question: "How does pay-to-unlock file delivery prevent unpaid final work?",
      answer:
        "You can show a preview image or status while keeping your final Google Drive, Figma, or ZIP download URL gated on the server. When you confirm payment in 1 tap on your phone, the final download button unlocks for your client immediately.",
    },
    {
      id: "bot-open-alerts",
      question: "Will WhatsApp link previews trigger fake open notifications?",
      answer:
        "No. Messaging apps crawl shared URLs to build preview cards. Finaca360 filters out crawler bots and waits for a real client browser session before sending a lock-screen push alert.",
    },
    {
      id: "why-pay-pro",
      question: "Why pay $19/month when WhatsApp, Gmail, and Google Drive are free?",
      answer:
        "Free tools scatter quotes, files, and payment links across chats, give zero open alerts when a hot client reads your quote, and force you to hand over final Drive links on trust. Protecting just one $1,000 project pays for over 4 years of Pro.",
    },
    {
      id: "when-android-launch",
      question: "When does the Finaca360 Android app launch?",
      answer:
        "This site is our pre-launch validation and early-access waitlist. Once we hit our 1,000 early-access request milestone from freelancers and small agencies, we move straight into shipping the Android release and inviting waitlist members in order.",
    },
    {
      id: "how-add-data",
      question: "How fast is it to create a client deal link on mobile?",
      answer:
        "Under 30 seconds. Pick a saved template (or dictate a 15-second voice note to format your scope), attach your saved payment link, and tap Share to send right into WhatsApp.",
    },
    {
      id: "privacy-and-opt-out",
      question: "What do you do with my waitlist email?",
      answer:
        "We use your email solely to notify you as early access opens and apply your 3 months of Pro free. Every message has an unsubscribe link, or email finaca702@gmail.com anytime to delete your record.",
    },
  ],
};
