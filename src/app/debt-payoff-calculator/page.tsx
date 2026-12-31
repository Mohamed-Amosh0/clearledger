import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { DebtPayoffCalculator } from "@/components/calculators/DebtPayoffCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Debt Snowball vs. Avalanche Calculator | ClearLedger",
  description:
    "Compare Debt Snowball and Debt Avalanche payoff timelines, interest saved, and account payoff order across multiple balances in your browser.",
  path: "/debt-payoff-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "Which method saves more money: Debt Snowball or Debt Avalanche?",
    answer:
      "The Debt Avalanche method always saves the most money—or ties the Snowball method—because it directs every extra dollar toward the account carrying the highest annual percentage rate (APR). Eliminating the highest-interest debt first minimizes how much interest accrues each month.",
  },
  {
    question: "When does the Debt Snowball method make sense?",
    answer:
      "The Debt Snowball method pays off the smallest balance first regardless of APR. If your balances have similar interest rates, or if closing an entire account in the first few months helps you stay consistent with your repayment budget, the modest extra interest cost can be a worthwhile trade-off.",
  },
  {
    question: "What happens to a debt's minimum payment once it is paid off?",
    answer:
      "In both strategies, your total monthly debt budget stays fixed. The moment one account reaches $0, its former minimum payment rolls directly into the extra payment targeting the next account on the list, accelerating payoff speed over time.",
  },
  {
    question: "Should I include my mortgage in a debt snowball or avalanche plan?",
    answer:
      "Most households exclude long-term, low-rate mortgages from short-term debt payoff plans and focus first on high-APR credit cards, store cards, personal loans, and auto loans. Once high-interest consumer balances are cleared, you can model extra mortgage payments in our Loan Amortization Calculator.",
  },
];

export default function DebtPayoffPage() {
  return (
    <CalculatorPageLayout
      slug="debt-payoff-calculator"
      breadcrumbLabel="Debt Payoff Calculator"
      h1="Debt Snowball vs. Avalanche Payoff Calculator"
      subtitle="Enter your balances, APRs, minimum payments, and extra monthly budget to compare exact payoff dates and total interest saved between both strategies."
      appName="ClearLedger Debt Snowball vs. Avalanche Calculator"
      appDescription="Free client-side multi-debt payoff calculator comparing Debt Snowball and Debt Avalanche timelines, interest savings, payoff curves, and CSV export."
      faqs={FAQS}
      calculator={<DebtPayoffCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            Debt Snowball vs. Debt Avalanche: How Both Methods Work
          </h2>
          <p>
            When you carry multiple balances—such as credit cards, auto loans,
            and student loans—paying only the minimums stretches repayment across
            years while compounding high APRs. Both the Debt Snowball and Debt
            Avalanche methods solve this by keeping your total monthly debt
            payment constant and rolling freed-up minimums forward as accounts
            close. The only difference is the order in which accounts receive
            your extra monthly dollars.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            How the Monthly Simulation Formula Runs
          </h3>
          <p>
            Rather than relying on rough averages, ClearLedger simulates every
            account month by month until all balances reach zero:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827] space-y-1">
            <div>1. Monthly Interest = Account Balance × (APR / 12)</div>
            <div>2. Apply minimum payments to every open account</div>
            <div>3. Remaining Budget = (Sum of Initial Minimums + Extra Budget) − Paid Minimums</div>
            <div>4. Apply Remaining Budget to Priority Account (Highest APR for Avalanche, Lowest Balance for Snowball)</div>
          </div>
          <p>
            When a priority account is paid off mid-month, any leftover cash
            from that month&apos;s budget immediately cascades to the next
            priority account so no repayment dollar sits idle.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Consider four accounts totaling{" "}
            <strong className="text-[#111827]">$25,900</strong> with combined
            minimums of <strong className="text-[#111827]">$575/month</strong>{" "}
            and an extra <strong className="text-[#111827]">$300/month</strong>{" "}
            budget ($875 total monthly commitment):
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">Store Card:</strong> $1,800 at
              26.5% APR ($60 min)
            </li>
            <li>
              <strong className="text-[#111827]">Credit Card A:</strong> $4,200
              at 22.9% APR ($110 min)
            </li>
            <li>
              <strong className="text-[#111827]">Student Loan:</strong> $8,400
              at 5.2% APR ($120 min)
            </li>
            <li>
              <strong className="text-[#111827]">Auto Loan:</strong> $11,500 at
              6.4% APR ($285 min)
            </li>
          </ul>
          <p>
            In this case, both strategies clear the Store Card first (it has
            both the smallest balance and highest APR) and Credit Card A second,
            then diverge on the Auto Loan versus Student Loan. When a household
            holds a large high-APR credit card alongside a smaller low-APR
            installment loan, the gap widens substantially—often saving hundreds
            or thousands of dollars in interest with the Avalanche method. Use
            the dual balance curve above to inspect both trajectories before
            committing to your monthly payment plan.
          </p>
        </div>
      }
    />
  );
}
