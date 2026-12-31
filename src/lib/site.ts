export const SITE_NAME = "ClearLedger";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://clearledger-97r.pages.dev";
export const CONTACT_EMAIL = "microapps.support+clearledger@gmail.com";

export const EDITORIAL_IMAGES = {
  heroDesk: {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
    width: 1200,
    height: 800,
    alt: "Financial ledger sheets, desktop calculator, and pen arranged on a clean desk workspace",
  },
  analyticsGuide: {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    width: 800,
    height: 533,
    alt: "Laptop displaying financial performance tables and planning charts on a wooden desk",
  },
  planningDesk: {
    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    width: 800,
    height: 533,
    alt: "Person reviewing printed financial worksheets and business calculations at a desk",
  },
} as const;

export interface CalculatorMeta {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: "Personal Finance" | "Business & Freelance" | "Debt & Credit";
  description: string;
  related: string[];
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "compound-interest-calculator",
    href: "/compound-interest-calculator",
    title: "Compound Interest Calculator",
    shortTitle: "Compound Interest",
    category: "Personal Finance",
    description:
      "Project long-term investment growth with recurring monthly contributions, compounding frequencies, and a year-by-year ledger.",
    related: [
      "loan-amortization-calculator",
      "salary-to-hourly-calculator",
      "debt-payoff-calculator",
    ],
  },
  {
    slug: "loan-amortization-calculator",
    href: "/loan-amortization-calculator",
    title: "Loan & Mortgage Amortization Calculator",
    shortTitle: "Loan Amortization",
    category: "Debt & Credit",
    description:
      "Calculate monthly loan payments, total interest cost, extra-payment savings, and a complete amortization schedule.",
    related: [
      "debt-payoff-calculator",
      "compound-interest-calculator",
      "salary-to-hourly-calculator",
    ],
  },
  {
    slug: "freelance-rate-calculator",
    href: "/freelance-rate-calculator",
    title: "Freelance Hourly Rate Calculator",
    shortTitle: "Freelance Rate",
    category: "Business & Freelance",
    description:
      "Determine your minimum viable hourly, daily, and project rates based on target take-home pay, overhead, taxes, and time off.",
    related: [
      "salary-to-hourly-calculator",
      "profit-margin-calculator",
      "compound-interest-calculator",
    ],
  },
  {
    slug: "profit-margin-calculator",
    href: "/profit-margin-calculator",
    title: "Profit Margin, Markup & Break-Even Calculator",
    shortTitle: "Profit Margin",
    category: "Business & Freelance",
    description:
      "Compare gross profit margin, markup percentage, net profit, and revenue breakdown across unit volume.",
    related: [
      "freelance-rate-calculator",
      "salary-to-hourly-calculator",
      "loan-amortization-calculator",
    ],
  },
  {
    slug: "debt-payoff-calculator",
    href: "/debt-payoff-calculator",
    title: "Debt Snowball vs. Avalanche Calculator",
    shortTitle: "Debt Payoff",
    category: "Debt & Credit",
    description:
      "Compare payoff timelines and total interest saved across multiple balances using the Debt Snowball and Debt Avalanche strategies.",
    related: [
      "loan-amortization-calculator",
      "compound-interest-calculator",
      "salary-to-hourly-calculator",
    ],
  },
  {
    slug: "salary-to-hourly-calculator",
    href: "/salary-to-hourly-calculator",
    title: "Salary to Hourly & Paycheck Calculator",
    shortTitle: "Salary to Hourly",
    category: "Personal Finance",
    description:
      "Convert annual salary, monthly, biweekly, weekly, daily, and hourly pay using your exact weekly hours and working weeks.",
    related: [
      "freelance-rate-calculator",
      "compound-interest-calculator",
      "profit-margin-calculator",
    ],
  },
];

export function getCalculatorBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function getRelatedCalculators(slug: string): CalculatorMeta[] {
  const current = getCalculatorBySlug(slug);
  if (!current) return CALCULATORS.slice(0, 3);
  return current.related
    .map((relSlug) => getCalculatorBySlug(relSlug))
    .filter((item): item is CalculatorMeta => Boolean(item));
}
