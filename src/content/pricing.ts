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
  heading: "Free to start. Upgrade when you're ready.",
  currency: CURRENCY,
  billingToggle: {
    ariaLabel: "Billing period",
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    saveTag: "Save 33%",
  },
  plans: [
    {
      id: "free",
      name: "Free",
      amount: 0,
      priceLabel: `${CURRENCY.symbol}0`,
      features: [
        "Auto-capture",
        "Voice and text entry",
        "Budgets",
        "Smart categories",
      ],
      ctaLabel: "Join the waitlist",
      highlighted: false,
    },
    {
      id: "plus",
      name: "Plus",
      badge: "MOST POPULAR",
      amount: 4.99,
      priceLabel: `${CURRENCY.symbol}4.99`,
      periodLabel: "/month",
      yearlyAmount: 39.99,
      yearlyPriceLabel: `${CURRENCY.symbol}39.99`,
      yearlyPeriodLabel: "/year",
      yearlyNote: `Yearly ${CURRENCY.symbol}39.99, save 33%`,
      yearlySavingsBadge: `Save 33% (billed yearly at ${CURRENCY.symbol}39.99)`,
      features: [
        "Unlimited accounts",
        "Cloud backup (optional)",
        "PDF reports",
        "Priority support",
      ],
      ctaLabel: "Join the waitlist",
      highlighted: true,
    },
  ],
  waitlistPerk: "Waitlist members get 3 months of Plus free at launch.",
};
