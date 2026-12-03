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
        "Up to 2 active client links / month",
        "1-tap project scope approval",
        "Route to your Stripe, PayPal, Wise or UPI link",
        "Fast WhatsApp & email sharing",
      ],
      ctaLabel: "Request early access",
      highlighted: false,
    },
    {
      id: "plus",
      name: "Pro",
      badge: "MOST POPULAR",
      amount: 19,
      priceLabel: `${CURRENCY.symbol}19`,
      periodLabel: "/month",
      yearlyAmount: 149,
      yearlyPriceLabel: `${CURRENCY.symbol}149`,
      yearlyPeriodLabel: "/year",
      yearlyNote: `Yearly ${CURRENCY.symbol}149, save 35%`,
      yearlySavingsBadge: `Save 35% (billed yearly at ${CURRENCY.symbol}149)`,
      features: [
        "Unlimited active client deal links",
        "Pay-to-unlock final deliverable gating",
        "Live bot-filtered open push alerts",
        "15s voice-to-scope + reusable templates",
        "Automated Day 3 / 14 / 30 email follow-ups",
      ],
      ctaLabel: "Request early access",
      highlighted: true,
    },
  ],
  waitlistPerk: "Early access members get 3 months of Pro free ($57 value) at Android launch.",
};
