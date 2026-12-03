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
      id: "how-add-data",
      question: "How do I add my bank, card, and invoice data?",
      answer:
        "You have 4 easy choices: (1) connect your bank or business card read-only, (2) sync Stripe, Wise, or PayPal, (3) drag in monthly CSV or PDF bank statements, or (4) upload or forward invoices and log offline payments in 5 seconds.",
    },
    {
      id: "only-reminders-or-full",
      question: "Is Finaca360 only an invoice reminder tool or full financial tracking?",
      answer:
        "It handles both sides of freelancer cashflow: collecting overdue client bills with polite reminders, AND tracking your business income, work vs. personal split, tax set-aside reserve, hidden fee leaks, and 13-week cash runway. It stays focused on business profit rather than personal lifestyle budgets.",
    },
    {
      id: "taxes-countries",
      question: "Taxes are different in the USA, UK, Australia, India, and EU. How does Finaca360 handle taxes?",
      answer:
        "You set your own reserve percentage (such as 10%, 20%, 25%, or 30%) based on your local country rules or your accountant's advice. Finaca360 automatically sets aside that chosen share before showing what is safe to pay yourself, and exports clean work-only files for your local tax preparer.",
    },
    {
      id: "why-pay-pro",
      question: "Why pay $29/month when spreadsheets or manual Gmail reminders are free?",
      answer:
        "Spreadsheets do not chase late clients politely at Day 3, 14, and 30, and manual sorting costs 2 to 4 hours every month plus year-end CPA cleanup fees. Collecting even one late $1,500 invoice earlier or catching one $142/mo fee leak pays for Finaca360 Pro for a full year.",
    },
    {
      id: "switch-bank",
      question: "Do I have to switch banks to use Finaca360?",
      answer:
        "No. Keep your existing business or personal accounts at Chase, Mercury, Wise, PayPal, Stripe, HDFC, Monzo, or any local bank. Connect read-only or upload CSV/PDF statements anytime.",
    },
    {
      id: "rude-reminders",
      question: "Will automated late-invoice reminders sound rude to clients?",
      answer:
        "Never. Each message references your project name and due date in a calm human tone you approve upfront, and you can pause or customize reminders per client in one click.",
    },
    {
      id: "is-my-data-safe",
      question: "Is my business data safe?",
      answer:
        "Yes. Finaca360 uses read-only connections and never stores bank passwords or moves money. Your records are never sold or used for ads, and you can export or delete everything anytime.",
    },
    {
      id: "when-does-it-launch",
      question: "Since Finaca360 is new, how does founding early access work?",
      answer:
        "We are launching V1 openly with our Founding Beta cohort of 100 freelancers and small studios. Early waitlist members lock in 3 months of Pro free ($87 value) and can vote on what ships next right after signup.",
    },
  ],
};
