import type { Metadata } from "next";
import { buildPageMetadata, type FaqItem } from "@/lib/seo";
import { CalculatorPageLayout } from "@/components/CalculatorPageLayout";
import { ProfitMarginCalculator } from "@/components/calculators/ProfitMarginCalculator";

export const metadata: Metadata = buildPageMetadata({
  title: "Profit Margin, Markup & Break-Even Calculator | ClearLedger",
  description:
    "Calculate gross profit margin %, markup %, net profit, and break-even unit volume from cost of goods, selling price, quantity, and fixed overhead.",
  path: "/profit-margin-calculator",
});

const FAQS: FaqItem[] = [
  {
    question: "What is the difference between profit margin and markup?",
    answer:
      "Both measure the same dollar profit per unit, but against different denominators. Gross profit margin divides unit profit by the selling price, while markup divides unit profit by the unit cost. For example, a product costing $50 and selling for $100 has a 50% gross margin ($50 / $100) and a 100% markup ($50 / $50).",
  },
  {
    question: "Why is gross margin always lower than markup percentage?",
    answer:
      "Whenever a product is sold at a profit, the selling price is higher than the unit cost. Dividing the same dollar profit by a larger number (selling price) always yields a smaller percentage than dividing by the smaller cost base. Gross margin can never reach 100% unless cost of goods is zero, whereas markup has no upper limit.",
  },
  {
    question: "How is the break-even unit volume calculated?",
    answer:
      "Break-even units equal Fixed Overhead Costs divided by Contribution Margin per unit (Selling Price minus Cost of Goods per unit), rounded up to the next whole unit. Below that volume, fixed overhead exceeds gross profit and the operation runs at a net loss.",
  },
  {
    question: "What is considered a healthy gross profit margin?",
    answer:
      "Healthy margins vary widely by industry. Grocery and high-volume wholesale often operate on 15% to 25% gross margins, retail and consumer e-commerce commonly target 45% to 65%, and digital products or SaaS businesses frequently exceed 75% because direct unit delivery costs are low.",
  },
];

export default function ProfitMarginPage() {
  return (
    <CalculatorPageLayout
      slug="profit-margin-calculator"
      breadcrumbLabel="Profit Margin Calculator"
      h1="Profit Margin, Markup & Break-Even Calculator"
      subtitle="Evaluate unit economics, compare gross margin against markup percentage, and determine the exact sales volume needed to cover fixed overhead."
      appName="ClearLedger Profit Margin, Markup & Break-Even Calculator"
      appDescription="Free client-side business calculator for gross profit margin, markup percentage, net profit, break-even unit volume, and downloadable CSV scenarios."
      faqs={FAQS}
      calculator={<ProfitMarginCalculator />}
      guideContent={
        <div className="space-y-5 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold tracking-tight text-[#111827]">
            Understanding Margin, Markup, and Break-Even Volume
          </h2>
          <p>
            Confusing profit margin with markup is one of the fastest ways to
            underprice inventory or miscalculate discounts. A business owner who
            adds a 40% markup thinking they have secured a 40% profit margin
            actually earns only a 28.6% gross margin—leaving far less room to
            absorb shipping, returns, advertising, and fixed overhead.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Exact Business Formulas
          </h3>
          <p>
            ClearLedger computes every profitability ratio directly from your
            unit cost (COGS), selling price, sales volume, and fixed overhead:
          </p>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 font-mono text-xs text-[#111827] space-y-1">
            <div>Unit Profit (Contribution Margin) = Selling Price − Cost of Goods</div>
            <div>Gross Profit Margin (%) = (Unit Profit / Selling Price) × 100</div>
            <div>Markup (%) = (Unit Profit / Cost of Goods) × 100</div>
            <div>Net Profit = (Unit Profit × Quantity) − Fixed Overhead Costs</div>
            <div>Break-Even Units = Fixed Overhead Costs / Unit Profit</div>
          </div>
          <p>
            Keep in mind that{" "}
            <strong className="text-[#111827]">Cost of Goods Sold (COGS)</strong>{" "}
            should include every variable expense tied to delivering one
            additional unit: manufacturing or wholesale cost, packaging,
            inbound freight, merchant payment fees, and per-order fulfillment.
          </p>

          <h3 className="text-base font-bold text-[#111827]">
            Practical Worked Example
          </h3>
          <p>
            Suppose an online store sources a product for{" "}
            <strong className="text-[#111827]">$28</strong> per unit (including
            packaging and transaction fees), sells it for{" "}
            <strong className="text-[#111827]">$65</strong>, expects to move{" "}
            <strong className="text-[#111827]">250 units</strong> per month,
            and pays <strong className="text-[#111827]">$2,500</strong> in
            monthly fixed overhead (storefront software, warehouse space, and
            baseline ads):
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-[#111827]">Unit Contribution:</strong>{" "}
              $65 − $28 = $37 gross profit per unit.
            </li>
            <li>
              <strong className="text-[#111827]">Gross Margin vs. Markup:</strong>{" "}
              Gross margin is $37 ÷ $65 ={" "}
              <strong className="text-[#111827]">56.92%</strong>, while markup
              is $37 ÷ $28 ={" "}
              <strong className="text-[#111827]">132.14%</strong>.
            </li>
            <li>
              <strong className="text-[#111827]">Break-Even Threshold:</strong>{" "}
              $2,500 ÷ $37 = 67.57, so the store breaks even on unit{" "}
              <strong className="text-[#111827]">68</strong> ($4,420 in
              revenue).
            </li>
            <li>
              <strong className="text-[#111827]">Net Monthly Profit:</strong>{" "}
              At 250 units ($16,250 revenue), gross profit is $9,250 and net
              profit after fixed costs is{" "}
              <strong className="text-[#111827]">$6,750</strong> (41.54% net
              margin).
            </li>
          </ul>
          <p>
            Before running a promotional discount, test the discounted selling
            price in the calculator to see how many additional units you must
            sell simply to match your pre-discount net profit.
          </p>
        </div>
      }
    />
  );
}
