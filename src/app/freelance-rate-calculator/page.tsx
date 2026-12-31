import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { FreelanceRateCalculator } from "@/components/calculators/FreelanceRateCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Freelance Hourly Rate Calculator — Day & Project | ClearLedger",
  description:
    "Calculate your minimum freelance hourly, day, and project rates from target net income, business expenses, taxes, billable hours, and vacation weeks.",
  path: "/freelance-rate-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "Why can't I divide my target salary by 2,080 hours to get my freelance rate?",
    answer:
      "A 40-hour salaried employee gets paid for 2,080 hours including holidays, vacation, sick days, and internal meetings, while the employer pays half of payroll taxes and benefits. Independent contractors typically bill 20 to 30 hours per week after subtracting sales, invoicing, admin, and unpaid time off, and must cover self-employment taxes and overhead themselves.",
  },
  {
    question: "What percentage of my week should I count as billable hours?",
    answer:
      "Most solo consultants and freelancers average 60% to 70% utilization—roughly 24 to 28 billable hours in a 40-hour workweek. The remaining 12 to 16 hours go toward client proposals, bookkeeping, marketing, skill maintenance, and email correspondence.",
  },
  {
    question: "What business expenses should be included in annual overhead?",
    answer:
      "Include health insurance premiums, software subscriptions, laptop and hardware depreciation, home office or coworking costs, business liability insurance, accounting fees, payment processing fees, and retirement contributions you fund yourself.",
  },
  {
    question: "How do I convert an hourly rate into a fixed project quote?",
    answer:
      "Estimate the realistic hours required for discovery, execution, revisions, and client communication, then multiply by your suggested buffered hourly rate rather than your bare minimum rate. The buffer protects your margin when client feedback cycles run longer than expected.",
  },
];

export default function FreelanceRatePage() {
  return (
    <CalculatorPageLayout
      slug="freelance-rate-calculator"
      breadcrumbLabel="Freelance Rate Calculator"
      h1="Freelance Hourly Rate & Income Calculator"
      subtitle="Work backward from your desired after-tax take-home income, overhead, tax rate, and realistic billable hours to price hourly, daily, and project work accurately."
      appName="ClearLedger Freelance Hourly Rate Calculator"
      appDescription="Free client-side freelance rate calculator computing minimum viable hourly, day, weekly, retainer, and project rates with CSV rate card export."
      faqs={FAQS}
      calculator={<FreelanceRateCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            How to Price Your Freelance Services Sustainably
          </h2>
          <p>
            One of the most common pricing mistakes among newly independent
            contractors is matching their former W-2 hourly equivalent. When you
            run a solo practice, your billing rate must fund four distinct
            buckets: your personal take-home pay, federal and local income plus
            self-employment taxes, annual operating expenses, and unpaid time
            spent off the clock.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            The Freelance Rate Formula
          </h3>
          <p>
            Because legitimate business expenses are deducted before income
            taxes are assessed on net profit, ClearLedger calculates your
            required gross annual revenue in two clear steps:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827] space-y-1">
            <div>Required Pre-Tax Profit = Target Net Income / (1 − Tax Rate)</div>
            <div>Gross Revenue Goal = Required Pre-Tax Profit + Annual Expenses</div>
            <div>Billable Hours/Year = (52 − Vacation Weeks) × Billable Hours/Week</div>
            <div>Minimum Hourly Rate = Gross Revenue Goal / Billable Hours/Year</div>
          </div>
          <p>
            To protect against client turnover, late invoices, or scope creep,
            the calculator also applies your chosen{" "}
            <strong className="text-[#111827]">Scope / Vacancy Buffer</strong>{" "}
            on top of the minimum viable rate to produce a suggested quoting
            rate.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Suppose an independent designer wants{" "}
            <strong className="text-[#111827]">$85,000</strong> in after-tax
            net income, budgets{" "}
            <strong className="text-[#111827]">$12,000</strong> for annual
            software, insurance, and equipment, estimates a{" "}
            <strong className="text-[#111827]">28%</strong> effective tax rate,
            takes <strong className="text-[#111827]">4 weeks</strong> off per
            year, and bills{" "}
            <strong className="text-[#111827]">26 hours</strong> per week:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">Pre-Tax Profit Needed:</strong>{" "}
              $85,000 ÷ (1 − 0.28) = $118,056 (setting aside $33,056 for taxes).
            </li>
            <li>
              <strong className="text-[#111827]">Gross Revenue Needed:</strong>{" "}
              $118,056 + $12,000 overhead = $130,056 per year.
            </li>
            <li>
              <strong className="text-[#111827]">Annual Billable Hours:</strong>{" "}
              48 working weeks × 26 billable hours = 1,248 billable hours.
            </li>
            <li>
              <strong className="text-[#111827]">Minimum Viable Rate:</strong>{" "}
              $130,056 ÷ 1,248 ={" "}
              <strong className="text-[#111827]">$104.21/hour</strong> (or
              roughly $834/day and $4,168 for a 40-hour project). With a 15%
              vacancy buffer, the suggested quoting rate is{" "}
              <strong className="text-[#111827]">$119.84/hour</strong>.
            </li>
          </ul>
          <p>
            Review your actual utilization every quarter. If you consistently
            bill fewer hours than projected, adjust either your hourly rate or
            your non-billable administrative workload rather than cutting into
            your tax reserve.
          </p>
        </div>
      }
    />
  );
}
