export type PlanId = "free" | "basic" | "premium";

export interface Plan {
  id:           PlanId;
  name:         string;
  price:        number | null;
  priceId:      string | null;
  signalsDay:   number | null;
  signalsWeek:  number;
  scoreFloor:   number;
  features:     string[];
  highlighted?: boolean;
  cta:          string;
  ctaHref:      string;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: null,
    priceId: null,
    signalsDay: null,
    signalsWeek: 2,
    scoreFloor: 0,
    cta: "Start Free",
    ctaHref: "/signup",
    features: [
      "2 signals per week",
      "Read-only dashboard",
      "SATS indicator (limited)",
      "Basic performance stats",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    price: 49.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_BASIC ?? "",
    signalsDay: 2,
    signalsWeek: 14,
    scoreFloor: 40,
    cta: "Get Basic",
    ctaHref: "/checkout?plan=basic",
    features: [
      "2 signals per day",
      "Full dashboard access",
      "All 6 indicators",
      "AI macro analysis (TA Views)",
      "SATS Quality screener",
      "Paper execution (your Alpaca account)",
      "Performance analytics",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 99.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PREMIUM ?? "",
    signalsDay: 3,
    signalsWeek: 21,
    scoreFloor: 30,
    highlighted: true,
    cta: "Get Premium",
    ctaHref: "/checkout?plan=premium",
    features: [
      "3 signals per day",
      "Everything in Basic",
      "Live execution (your Alpaca account)",
      "API token access",
      "Priority signal feed",
      "Lower score threshold (more signals)",
      "Early access to new features",
    ],
  },
];

export const PLAN_MAP: Record<PlanId, Plan> = Object.fromEntries(
  PLANS.map((p) => [p.id, p])
) as Record<PlanId, Plan>;
