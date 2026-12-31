import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Clock,
  CreditCard,
  Home as HomeIcon,
  Lock,
  Percent,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  CALCULATORS,
  EDITORIAL_IMAGES,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import {
  AdSlotDisplayRectangle,
  AdSlotNativeBanner,
  AdSlotTopBanner,
} from "@/components/AdSlots";

export const metadata: Metadata = buildPageMetadata({
  title: "ClearLedger — Privacy-First Financial & Business Calculators",
  description:
    "Free personal finance and business calculators running locally in your browser. Model compound interest, loans, freelance rates, profit margins, and debt payoff.",
  path: "/",
});

const ICON_MAP: Record<string, React.ReactNode> = {
  "compound-interest-calculator": (
    <TrendingUp className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
  "loan-amortization-calculator": (
    <HomeIcon className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
  "freelance-rate-calculator": (
    <Briefcase className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
  "profit-margin-calculator": (
    <Percent className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
  "debt-payoff-calculator": (
    <CreditCard className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
  "salary-to-hourly-calculator": (
    <Clock className="h-5 w-5 text-[#065F46]" aria-hidden="true" />
  ),
};

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Privacy-first personal finance and business calculator directory running 100% locally in your browser.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={websiteSchema} />

      {/* Editorial Masthead Hero */}
      <section className="grid grid-cols-1 items-center gap-8 border-b border-[#E5E7EB] pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-1.5 rounded border border-[#065F46]/25 bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Private Client-Side Financial Tools
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Precision Personal Finance &amp; Business Calculators
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
            ClearLedger provides transparent financial worksheets for savings
            growth, mortgage amortization, freelance pricing, product margins,
            debt repayment, and paycheck conversion. Every calculation runs
            directly inside your browser—no accounts, no tracking forms, and no
            server storage.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#calculator-directory"
              className="inline-flex items-center gap-2 rounded bg-[#065F46] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#047857]"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Browse Calculators
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded border border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#065F46] hover:text-[#065F46]"
            >
              Read Formula Methodology
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF]">
            <img
              src={EDITORIAL_IMAGES.heroDesk.src}
              width={EDITORIAL_IMAGES.heroDesk.width}
              height={EDITORIAL_IMAGES.heroDesk.height}
              alt={EDITORIAL_IMAGES.heroDesk.alt}
              loading="lazy"
              className="h-64 w-full object-cover sm:h-72"
            />
            <div className="border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#4B5563]">
              Every worksheet exports clean CSV schedules and plain-text
              summaries for your own records.
            </div>
          </div>
        </div>
      </section>

      <div className="pt-4">
        <AdSlotTopBanner />
      </div>

      {/* Calculator Directory */}
      <section
        id="calculator-directory"
        aria-labelledby="directory-heading"
        className="py-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="directory-heading"
              className="text-2xl font-bold tracking-tight text-[#111827]"
            >
              Financial &amp; Business Calculator Directory
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Select a dedicated calculator below for interactive charts,
              sortable schedules, and formula guides.
            </p>
          </div>
          <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-[#065F46]">
            {CALCULATORS.length} Live Tools
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CALCULATORS.map((calc) => (
            <Link
              key={calc.slug}
              href={calc.href}
              className="group flex flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 transition-colors hover:border-[#065F46]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded border border-[#065F46]/20 bg-[#ECFDF5]">
                    {ICON_MAP[calc.slug]}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    {calc.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#111827] group-hover:text-[#065F46]">
                  {calc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {calc.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 border-t border-[#E5E7EB] pt-4 text-xs font-semibold text-[#065F46]">
                <span>Open calculator</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <AdSlotNativeBanner />

      {/* Editorial Guides & Planning Cards */}
      <section
        aria-labelledby="planning-guides-heading"
        className="border-t border-[#E5E7EB] py-12"
      >
        <h2
          id="planning-guides-heading"
          className="text-2xl font-bold tracking-tight text-[#111827]"
        >
          Planning Workflows &amp; Editorial Standards
        </h2>
        <p className="mt-1 text-sm text-[#4B5563]">
          Pair related tools together to evaluate real household and small
          business decisions.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF]">
            <img
              src={EDITORIAL_IMAGES.analyticsGuide.src}
              width={EDITORIAL_IMAGES.analyticsGuide.width}
              height={EDITORIAL_IMAGES.analyticsGuide.height}
              alt={EDITORIAL_IMAGES.analyticsGuide.alt}
              loading="lazy"
              className="h-48 w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                Business &amp; Independent Work
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#111827]">
                From W-2 Salary to Sustainable Freelance Pricing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Start by converting your current annual salary into an exact
                hourly baseline, then factor in self-employment taxes, annual
                overhead, and realistic billable utilization before quoting your
                first client project.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/salary-to-hourly-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Salary to Hourly &rarr;
                </Link>
                <Link
                  href="/freelance-rate-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Freelance Rate Calculator &rarr;
                </Link>
                <Link
                  href="/profit-margin-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Profit Margin &rarr;
                </Link>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FFFFFF]">
            <img
              src={EDITORIAL_IMAGES.planningDesk.src}
              width={EDITORIAL_IMAGES.planningDesk.width}
              height={EDITORIAL_IMAGES.planningDesk.height}
              alt={EDITORIAL_IMAGES.planningDesk.alt}
              loading="lazy"
              className="h-48 w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                Household Balance Sheet
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#111827]">
                Balancing Extra Debt Payments Against Long-Term Investing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Compare guaranteed interest savings from paying off high-APR
                debt or adding extra mortgage principal against projected
                long-term compound investment returns over the same time
                horizon.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/debt-payoff-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Debt Snowball vs. Avalanche &rarr;
                </Link>
                <Link
                  href="/loan-amortization-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Loan Amortization &rarr;
                </Link>
                <Link
                  href="/compound-interest-calculator"
                  className="text-[#065F46] hover:underline"
                >
                  Compound Interest &rarr;
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <AdSlotDisplayRectangle />

      {/* Privacy & Accuracy Strip */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
              <ShieldCheck className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
              Zero Data Transmission
            </div>
            <p className="text-xs leading-relaxed text-[#4B5563]">
              Your income, loan balances, and business costs stay strictly in
              browser memory and are cleared when you close the tab.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
              <Calculator className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
              Transparent Formulas
            </div>
            <p className="text-xs leading-relaxed text-[#4B5563]">
              Every tool documents its exact equation, compounding assumptions,
              and worked numerical examples directly below the results.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
              <TrendingUp className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
              CSV &amp; Summary Exports
            </div>
            <p className="text-xs leading-relaxed text-[#4B5563]">
              Copy formatted summaries for meetings or download complete
              amortization and growth schedules as CSV spreadsheets.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
