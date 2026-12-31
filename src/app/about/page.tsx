import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { CALCULATORS, CONTACT_EMAIL, EDITORIAL_IMAGES } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About ClearLedger & Financial Formula Methodology",
  description:
    "Learn how ClearLedger builds transparent, privacy-first financial calculators using standard banking, accounting, and amortization formulas.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About & Methodology", path: "/about" },
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbSchema} />
      <Breadcrumb currentLabel="About & Methodology" />

      <article className="space-y-8 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-10">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            About ClearLedger &amp; Formula Methodology
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            ClearLedger is an independent reference hub of personal finance and
            small-business calculators built on two principles: mathematical
            transparency and strict client-side privacy.
          </p>
        </header>

        <figure className="overflow-hidden rounded-md border border-[#E5E7EB]">
          <img
            src={EDITORIAL_IMAGES.heroDesk.src}
            width={EDITORIAL_IMAGES.heroDesk.width}
            height={EDITORIAL_IMAGES.heroDesk.height}
            alt={EDITORIAL_IMAGES.heroDesk.alt}
            loading="lazy"
            className="h-60 w-full object-cover sm:h-72"
          />
          <figcaption className="border-t border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2 text-xs text-[#4B5563]">
            All ClearLedger calculations follow standard financial accounting
            conventions and run locally in your browser.
          </figcaption>
        </figure>

        <section className="space-y-3 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold text-[#111827]">
            Why We Built ClearLedger
          </h2>
          <p>
            Many online financial calculators bury basic answers behind email
            sign-up walls, lead-generation forms, or opaque estimates that hide
            how the numbers were derived. ClearLedger removes those barriers.
            Every calculator loads as a fast static page, updates live as you
            adjust inputs, and prints the underlying formula directly below the
            worksheet so you can verify every line item.
          </p>
        </section>

        <section className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold text-[#111827]">
            Core Formula Standards
          </h2>
          <ul className="space-y-3">
            <li className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <strong className="text-[#111827]">
                Compound Interest &amp; APY:
              </strong>{" "}
              Converts nominal annual rates under daily (365), monthly (12),
              quarterly (4), or annual (1) compounding into exact monthly growth
              factors using{" "}
              <code className="font-mono text-xs text-[#111827]">
                (1 + r/n)^(n/12) − 1
              </code>{" "}
              and simulates end-of-month recurring contributions.
            </li>
            <li className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <strong className="text-[#111827]">
                Fixed-Rate Amortization:
              </strong>{" "}
              Uses the standard level-payment formula{" "}
              <code className="font-mono text-xs text-[#111827]">
                M = P[r(1+r)^n]/[(1+r)^n − 1]
              </code>
              . Extra monthly payments reduce unpaid principal directly in the
              month paid, recalculating subsequent monthly interest on the lower
              balance.
            </li>
            <li className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <strong className="text-[#111827]">
                Multi-Debt Repayment Simulation:
              </strong>{" "}
              Simulates Snowball (lowest balance first) and Avalanche (highest
              APR first) month by month, accruing monthly interest, paying all
              minimums, and rolling freed-up minimums into the next priority
              account until all balances reach zero.
            </li>
            <li className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <strong className="text-[#111827]">
                Business Margin &amp; Freelance Pricing:
              </strong>{" "}
              Separates gross margin (profit ÷ price) from markup (profit ÷
              cost), calculates exact break-even unit volumes against fixed
              overhead, and backs out required gross freelance revenue from
              after-tax net income goals and billable capacity.
            </li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-[#E5E7EB] pt-6 text-sm leading-relaxed text-[#4B5563]">
          <h2 className="text-xl font-bold text-[#111827]">
            Explore Our Calculators
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {CALCULATORS.map((calc) => (
              <Link
                key={calc.slug}
                href={calc.href}
                className="font-medium text-[#065F46] hover:text-[#047857] hover:underline"
              >
                {calc.title} &rarr;
              </Link>
            ))}
          </div>
          <p className="pt-3 text-xs text-[#4B5563]">
            Spotted a rounding edge case or want to suggest a new financial
            worksheet? Email us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#065F46] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
