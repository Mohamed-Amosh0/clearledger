import type { FaqItem } from "@/lib/seo";

interface FaqAccordionProps {
  headingId?: string;
  title?: string;
  items: FaqItem[];
}

export function FaqAccordion({
  headingId = "faq-heading",
  title = "Frequently Asked Questions",
  items,
}: FaqAccordionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="ledger-accordion rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-8"
    >
      <h2
        id={headingId}
        className="mb-4 text-xl font-bold tracking-tight text-[#111827]"
      >
        {title}
      </h2>
      <div>
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <div className="pb-4 pl-6 pr-2 text-sm leading-relaxed text-[#4B5563]">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
