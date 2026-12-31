import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { LoanAmortizationCalculator } from "@/components/calculators/LoanAmortizationCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Loan & Mortgage Amortization Calculator | ClearLedger",
  description:
    "Calculate monthly loan and mortgage payments, extra principal interest savings, and a sortable yearly or monthly amortization table with CSV export.",
  path: "/loan-amortization-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "How does an extra monthly payment reduce total mortgage interest?",
    answer:
      "Every extra dollar paid toward principal immediately lowers the remaining loan balance. Because next month's interest is calculated on that smaller balance, less of each future payment goes to interest and more goes to principal—creating a snowball effect that shortens the loan term and eliminates interest on the dropped months.",
  },
  {
    question: "Does the monthly payment include property taxes or homeowners insurance?",
    answer:
      "No. This calculator computes Principal and Interest (P&I), which is the core amortized loan payment set by your lender. For a complete housing budget (PITI), add your estimated monthly property taxes, homeowners insurance, HOA dues, and private mortgage insurance if applicable.",
  },
  {
    question: "Why is so much of my early loan payment spent on interest?",
    answer:
      "Fixed-rate loans use level payments, while monthly interest is calculated as a percentage of the current unpaid balance. At the start of a 30-year mortgage, the balance is at its peak, so interest consumes the largest share of each payment. Over time, as principal declines, the ratio flips.",
  },
  {
    question: "Can I use this amortization calculator for auto or personal loans?",
    answer:
      "Yes. Switch the term unit to Months (for example, 48, 60, or 72 months) and enter your auto or personal loan balance and APR. The standard fixed-rate amortization formula applies identically to fixed-rate mortgages, auto loans, and installment personal loans.",
  },
];

export default function LoanAmortizationPage() {
  return (
    <CalculatorPageLayout
      slug="loan-amortization-calculator"
      breadcrumbLabel="Loan & Mortgage Calculator"
      h1="Loan & Mortgage Amortization Calculator"
      subtitle="Calculate fixed monthly principal-and-interest payments, test extra monthly principal contributions, and inspect the complete amortization schedule."
      appName="ClearLedger Loan & Mortgage Amortization Calculator"
      appDescription="Free client-side loan and mortgage payment calculator with extra principal payoff analysis, annual principal-vs-interest chart, and downloadable CSV amortization schedule."
      faqs={FAQS}
      calculator={<LoanAmortizationCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            How Loan Amortization Works
          </h2>
          <p>
            Amortization is the process of paying down a fixed-rate loan through
            equal scheduled installments over a set term. Each monthly payment
            covers two components: the interest accrued on the remaining balance
            for that month, and a principal reduction that permanently lowers
            what you owe.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            The Monthly Payment Formula
          </h3>
          <p>
            Lenders determine your fixed monthly principal-and-interest payment{" "}
            <strong className="text-[#111827]">M</strong> using the standard
            amortization equation:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827]">
            M = P × [ r × (1 + r)^n ] / [ (1 + r)^n − 1 ]
          </div>
          <p>
            In this formula, <strong className="text-[#111827]">P</strong> is
            the original loan principal,{" "}
            <strong className="text-[#111827]">r</strong> is the monthly
            interest rate (annual APR divided by 12), and{" "}
            <strong className="text-[#111827]">n</strong> is the total number of
            monthly payments (for example, 360 months for a 30-year mortgage or
            60 months for a 5-year auto loan). If the APR is 0%, the monthly
            payment simplifies to{" "}
            <code className="rounded bg-[#FAF9F6] px-1.5 py-0.5 text-xs text-[#111827]">
              P / n
            </code>
            .
          </p>
          <p>
            Each month in the schedule computes{" "}
            <code className="rounded bg-[#FAF9F6] px-1.5 py-0.5 text-xs text-[#111827]">
              Interest = Balance × r
            </code>
            , subtracts that from the scheduled payment to find regular
            principal reduction, and applies any extra monthly payment directly
            against the remaining balance.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Consider a <strong className="text-[#111827]">$320,000</strong>{" "}
            30-year fixed mortgage at{" "}
            <strong className="text-[#111827]">6.25% APR</strong>:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">
                Baseline Monthly Payment:
              </strong>{" "}
              $1,970.29 per month for 360 months, resulting in $389,306 in total
              interest and $709,306 in total payments.
            </li>
            <li>
              <strong className="text-[#111827]">Month 1 Breakdown:</strong>{" "}
              $1,666.67 goes to interest while only $303.62 reduces principal.
            </li>
            <li>
              <strong className="text-[#111827]">
                Adding $150 Extra per Month:
              </strong>{" "}
              Increasing the monthly outlay to $2,120.29 cuts total interest to
              roughly $318,747—saving over{" "}
              <strong className="text-[#111827]">$70,500</strong> and paying off
              the mortgage roughly{" "}
              <strong className="text-[#111827]">4 years and 9 months</strong>{" "}
              ahead of schedule.
            </li>
          </ul>
          <p>
            Before sending extra principal payments, verify with your loan
            servicer that there are no prepayment penalties and confirm that
            overpayments are applied directly to principal rather than advancing
            next month&apos;s due date.
          </p>
        </div>
      }
    />
  );
}
