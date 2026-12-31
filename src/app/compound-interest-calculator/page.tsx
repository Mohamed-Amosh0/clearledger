import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { CompoundInterestCalculator } from "@/components/calculators/CompoundInterestCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Compound Interest Calculator — Growth Schedule | ClearLedger",
  description:
    "Calculate compound interest with monthly contributions, daily to annual compounding, principal-vs-interest charts, and an exportable CSV ledger.",
  path: "/compound-interest-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "What is the difference between APR and APY when compounding?",
    answer:
      "APR (Annual Percentage Rate) is the stated nominal annual interest rate before compounding is applied. APY (Annual Percentage Yield) reflects the actual yearly return after compounding takes effect. At a 7.5% nominal rate compounded monthly, the effective APY is 7.76% because each month's earned interest begins generating interest in the following month.",
  },
  {
    question: "How much does compounding frequency affect long-term returns?",
    answer:
      "More frequent compounding produces slightly higher ending balances, though the gap narrows once you move beyond monthly compounding. On a $10,000 deposit earning 7% over 20 years, annual compounding yields $38,697, monthly compounding yields $40,387, and daily compounding yields $40,547. Consistent contributions and time horizon usually matter far more than daily versus monthly compounding.",
  },
  {
    question: "When are monthly contributions added in this calculator?",
    answer:
      "Monthly contributions are modeled as regular end-of-month deposits (an ordinary annuity), which matches standard payroll retirement contributions and automated monthly brokerage transfers. Each deposit earns compound interest from the following month through the end of your chosen time horizon.",
  },
  {
    question: "Does this compound interest calculator account for inflation or taxes?",
    answer:
      "The calculator projects nominal pre-tax growth so you can compare accounts on a consistent baseline. To estimate real purchasing power, subtract expected annual inflation (for example, 2.5% to 3%) from your nominal rate of return before running the projection.",
  },
];

export default function CompoundInterestPage() {
  return (
    <CalculatorPageLayout
      slug="compound-interest-calculator"
      breadcrumbLabel="Compound Interest Calculator"
      h1="Compound Interest & Investment Growth Calculator"
      subtitle="Model how an initial deposit and recurring monthly contributions grow over time under daily, monthly, quarterly, or annual compounding."
      appName="ClearLedger Compound Interest Calculator"
      appDescription="Free client-side compound interest calculator with monthly contributions, effective APY calculation, stacked growth chart, and CSV schedule export."
      faqs={FAQS}
      calculator={<CompoundInterestCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            How Compound Interest Works
          </h2>
          <p>
            Compound interest occurs when the interest earned on your savings or
            investments is added back to your principal balance, allowing future
            interest periods to calculate returns on a larger base. Unlike
            simple interest—which applies only to your original deposit—compound
            growth accelerates over longer horizons because each year&apos;s
            gains generate additional earnings in subsequent years.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            The Mathematical Formula
          </h3>
          <p>
            For a lump-sum principal alone, future value follows the standard
            compound interest equation:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827]">
            A = P × (1 + r / n)^(n × t)
          </div>
          <p>
            Where <strong className="text-[#111827]">A</strong> is the ending
            balance, <strong className="text-[#111827]">P</strong> is the
            initial deposit, <strong className="text-[#111827]">r</strong> is
            the nominal annual interest rate expressed as a decimal,{" "}
            <strong className="text-[#111827]">n</strong> is the number of
            compounding periods per year (365 for daily, 12 for monthly, 4 for
            quarterly, or 1 for annual), and{" "}
            <strong className="text-[#111827]">t</strong> is the number of
            years.
          </p>
          <p>
            When you add a recurring monthly contribution{" "}
            <strong className="text-[#111827]">PMT</strong>, ClearLedger
            converts your chosen compounding frequency into its equivalent
            monthly growth factor{" "}
            <code className="rounded bg-[#FAF9F6] px-1.5 py-0.5 text-xs text-[#111827]">
              i = (1 + r / n)^(n / 12) − 1
            </code>{" "}
            and steps through every month to produce an exact year-by-year
            ledger. The effective annual yield (APY) is calculated as{" "}
            <code className="rounded bg-[#FAF9F6] px-1.5 py-0.5 text-xs text-[#111827]">
              APY = (1 + r / n)^n − 1
            </code>
            .
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Suppose you open a long-term investment account with an initial
            deposit of <strong className="text-[#111827]">$10,000</strong> and
            automate a <strong className="text-[#111827]">$500</strong>{" "}
            monthly contribution for{" "}
            <strong className="text-[#111827]">20 years</strong> at a{" "}
            <strong className="text-[#111827]">7.5%</strong> nominal annual
            return compounded monthly.
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">Total Cash Contributed:</strong>{" "}
              $10,000 initial deposit plus $120,000 in monthly deposits ($500 ×
              240 months), totaling $130,000 out of pocket.
            </li>
            <li>
              <strong className="text-[#111827]">
                Total Compound Interest Earned:
              </strong>{" "}
              Approximately $191,488 generated purely from reinvested returns.
            </li>
            <li>
              <strong className="text-[#111827]">Ending Balance:</strong>{" "}
              Approximately $321,488—meaning nearly 60% of the final account
              value comes from compounding rather than direct deposits.
            </li>
          </ul>
          <p>
            Notice how the stacked bar chart shifts over time: during the first
            five years, your own deposits account for most of the balance. By
            year 15 and beyond, annual interest earned exceeds your annual
            contributions, illustrating why starting earlier reduces the monthly
            savings required to reach the same retirement target.
          </p>
        </div>
      }
    />
  );
}
