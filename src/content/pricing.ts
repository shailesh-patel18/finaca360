export interface PricingPlan {
  id: "free" | "plus";
  name: string;
  badge?: string;
  amount: number;
  priceLabel: string;
  periodLabel?: string;
  yearlyAmount?: number;
  yearlyPriceLabel?: string;
  yearlyPeriodLabel?: string;
  yearlyNote?: string;
  yearlySavingsBadge?: string;
  features: readonly string[];
  ctaLabel: string;
  highlighted: boolean;
}

export interface PricingContent {
  heading: string;
  currency: {
    code: string;
    symbol: string;
  };
  billingToggle: {
    ariaLabel: string;
    monthlyLabel: string;
    yearlyLabel: string;
    saveTag: string;
  };
  plans: readonly PricingPlan[];
  waitlistPerk: string;
}

const CURRENCY = {
  code: "USD",
  symbol: "$",
} as const;

export const PRICING_CONTENT: PricingContent = {
  heading: "Start free. Upgrade when it pays for itself.",
  currency: CURRENCY,
  billingToggle: {
    ariaLabel: "Billing period",
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    saveTag: "Save 28%",
  },
  plans: [
    {
      id: "free",
      name: "Starter",
      amount: 0,
      priceLabel: `${CURRENCY.symbol}0`,
      features: [
        "Monthly cashflow view",
        "1-tap work vs. personal split",
        "Tax & bill reserve guide",
        "CSV & PDF summary",
      ],
      ctaLabel: "Join the waitlist",
      highlighted: false,
    },
    {
      id: "plus",
      name: "Pro",
      badge: "MOST POPULAR",
      amount: 29,
      priceLabel: `${CURRENCY.symbol}29`,
      periodLabel: "/month",
      yearlyAmount: 249,
      yearlyPriceLabel: `${CURRENCY.symbol}249`,
      yearlyPeriodLabel: "/year",
      yearlyNote: `Yearly ${CURRENCY.symbol}249, save 28%`,
      yearlySavingsBadge: `Save 28% (billed yearly at ${CURRENCY.symbol}249)`,
      features: [
        "Auto late-invoice reminders",
        "Hidden FX & card fee alerts",
        "13-week cash crunch alerts",
        "Accountant-ready tax exports",
      ],
      ctaLabel: "Join the waitlist",
      highlighted: true,
    },
  ],
  waitlistPerk: "Early waitlist members get 3 months of Pro free at launch.",
};
