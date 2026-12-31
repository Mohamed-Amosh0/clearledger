import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getRelatedCalculators } from "@/lib/site";

interface RelatedCalculatorsProps {
  currentSlug: string;
}

export function RelatedCalculators({ currentSlug }: RelatedCalculatorsProps) {
  const related = getRelatedCalculators(currentSlug);

  return (
    <section
      aria-labelledby="related-calculators-heading"
      className="mt-8 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-3">
        <h2
          id="related-calculators-heading"
          className="text-base font-bold tracking-tight text-[#111827]"
        >
          Related Financial Calculators
        </h2>
        <Link
          href="/"
          className="text-xs font-semibold text-[#065F46] hover:text-[#047857] hover:underline"
        >
          View all tools
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {related.map((calc) => (
          <Link
            key={calc.slug}
            href={calc.href}
            className="group flex flex-col justify-between rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4 transition-colors hover:border-[#065F46] hover:bg-[#ECFDF5]/40"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#065F46]">
                {calc.category}
              </span>
              <h3 className="mt-1 text-sm font-bold text-[#111827] group-hover:text-[#065F46]">
                {calc.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                {calc.description}
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#065F46]">
              Open calculator
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
