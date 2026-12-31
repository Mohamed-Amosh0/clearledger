import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { SalaryToHourlyCalculator } from "@/components/calculators/SalaryToHourlyCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Salary to Hourly & Paycheck Calculator | ClearLedger",
  description:
    "Convert annual salary, monthly, biweekly, weekly, daily, and hourly pay using your exact weekly hours and working weeks per year.",
  path: "/salary-to-hourly-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "How much is $75,000 a year per hour?",
    answer:
      "Based on a standard full-time schedule of 40 hours per week and 52 weeks per year (2,080 annual hours), a $75,000 annual salary equals $36.06 per hour before taxes, $6,250 per month, and $2,884.62 per biweekly paycheck.",
  },
  {
    question: "What is the difference between biweekly and semi-monthly paychecks?",
    answer:
      "Biweekly payroll issues a paycheck every two weeks, resulting in 26 paychecks per year (including two months each year with three paychecks). Semi-monthly payroll pays twice a month on fixed dates such as the 1st and 15th, resulting in 24 slightly larger paychecks per year.",
  },
  {
    question: "How should I adjust working weeks if I have unpaid time off?",
    answer:
      "Salaried employees with paid vacation and holidays should keep Working Weeks at 52 because annual pay continues during paid time off. Hourly workers or contractors who do not get paid during holidays or vacation should reduce Working Weeks to their actual paid weeks (for example, 48 or 50 weeks) to see their true annual income.",
  },
  {
    question: "Are these paycheck figures gross or net after taxes?",
    answer:
      "All figures shown are pre-tax gross earnings so you can accurately compare job offers across states and benefit packages. Actual take-home pay depends on federal and state tax brackets, Social Security and Medicare withholdings, health insurance premiums, and retirement contributions.",
  },
];

export default function SalaryToHourlyPage() {
  return (
    <CalculatorPageLayout
      slug="salary-to-hourly-calculator"
      breadcrumbLabel="Salary to Hourly Calculator"
      h1="Salary to Hourly & Paycheck Breakdown Calculator"
      subtitle="Convert between annual salary, monthly, biweekly, weekly, daily, and hourly gross pay using your exact weekly schedule and working weeks per year."
      appName="ClearLedger Salary to Hourly & Paycheck Calculator"
      appDescription="Free client-side salary to hourly converter showing pre-tax breakdowns across annual, monthly, semi-monthly, biweekly, weekly, daily, and hourly pay periods."
      faqs={FAQS}
      calculator={<SalaryToHourlyCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            How Salary-to-Hourly Conversion Works
          </h2>
          <p>
            Comparing a salaried job offer against an hourly contract—or
            evaluating how a 45-hour workweek changes your effective hourly
            wage—requires converting both offers onto the same annual hour base.
            Standard HR benchmarks assume 2,080 working hours per year (40 hours
            per week × 52 weeks), but adjusting for your actual hours worked
            often reveals a very different effective hourly rate.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            The Paycheck Conversion Formulas
          </h3>
          <p>
            ClearLedger normalizes whichever pay period you enter into annual
            gross compensation, then derives every other pay cycle from your
            total annual hours:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827] space-y-1">
            <div>Total Annual Hours = Hours per Week × Working Weeks per Year</div>
            <div>Hourly Rate = Annual Salary / Total Annual Hours</div>
            <div>Monthly Pay = Annual Salary / 12 &nbsp;|&nbsp; Semi-Monthly = Annual / 24</div>
            <div>Biweekly Pay = Annual Salary / 26 &nbsp;|&nbsp; Weekly = Annual / Working Weeks</div>
          </div>
          <p>
            A quick mental shortcut for a standard 2,080-hour year is to divide
            an annual salary in thousands by 2 (for instance, $80,000 ≈
            $40/hour, exact figure $38.46/hour). For precise offer comparisons
            or overtime planning, exact division by your true weekly hours is
            essential.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Compare two competing job offers: Role A pays an annual salary of{" "}
            <strong className="text-[#111827]">$75,000</strong> with a regular{" "}
            <strong className="text-[#111827]">40-hour</strong> week (52 paid
            weeks), while Role B pays{" "}
            <strong className="text-[#111827]">$82,000</strong> but routinely
            requires <strong className="text-[#111827]">50 hours</strong> per
            week:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">Role A ($75,000 / 2,080 hrs):</strong>{" "}
              <strong className="text-[#111827]">$36.06/hour</strong>,
              $6,250/month, and $2,884.62 biweekly.
            </li>
            <li>
              <strong className="text-[#111827]">Role B ($82,000 / 2,600 hrs):</strong>{" "}
              <strong className="text-[#111827]">$31.54/hour</strong>,
              $6,833.33/month, and $3,153.85 biweekly.
            </li>
          </ul>
          <p>
            Even though Role B advertises $7,000 more in annual gross pay, the
            extra 10 hours per week lowers your effective hourly compensation by
            more than $4.50 per hour. When evaluating a move into independent
            consulting, pair these numbers with our Freelance Rate Calculator to
            account for self-employment taxes and non-billable time.
          </p>
        </div>
      }
    />
  );
}
