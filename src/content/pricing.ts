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
  heading: "Simple pricing when the Android app launches.",
  currency: CURRENCY,
  billingToggle: {
    ariaLabel: "Billing period",
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    saveTag: "Save 35%",
  },
  plans: [
    {
      id: "free",
      name: "Starter",
      amount: 0,
      priceLabel: `${CURRENCY.symbol}0`,
      features: [
        "Up to 2 active 5-stage client links / mo",
        "Pre-built templates across any industry",
        "1-tap proposal approval + WhatsApp share",
        "Route payments to your own Stripe, PayPal or Wise",
      ],
      ctaLabel: "Request early access",
      highlighted: false,
    },
    {
      id: "plus",
      name: "Pro",
      badge: "MOST POPULAR",
      amount: 29.99,
      priceLabel: `${CURRENCY.symbol}29.99`,
      periodLabel: "/month USD",
      yearlyAmount: 234,
      yearlyPriceLabel: `${CURRENCY.symbol}234`,
      yearlyPeriodLabel: "/year USD",
      yearlyNote: `Yearly ${CURRENCY.symbol}234 USD, save 35%`,
      yearlySavingsBadge: `Save 35% (billed yearly at ${CURRENCY.symbol}234 USD)`,
      features: [
        "Unlimited active client lifecycles & templates",
        "Both-side stage tracking (Proposal to Maintenance)",
        "Pay-to-unlock closing deliverable vault",
        "Live bot-filtered open push alerts on Android",
        "Repeat retainer & post-close check-in mode",
      ],
      ctaLabel: "Request early access",
      highlighted: true,
    },
  ],
  waitlistPerk: "Early access members get 3 months of Pro free ($89.97 USD value) at Android launch.",
};
