import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { RelatedCalculators } from "@/components/RelatedCalculators";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  AdSlotDisplayRectangle,
  AdSlotNativeBanner,
  AdSlotTopBanner,
} from "@/components/AdSlots";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
  type FaqItem,
} from "@/lib/seo";

interface CalculatorPageLayoutProps {
  slug: string;
  breadcrumbLabel: string;
  h1: string;
  subtitle: string;
  appName: string;
  appDescription: string;
  faqs: FaqItem[];
  calculator: React.ReactNode;
  guideContent: React.ReactNode;
}

export function CalculatorPageLayout({
  slug,
  breadcrumbLabel,
  h1,
  subtitle,
  appName,
  appDescription,
  faqs,
  calculator,
  guideContent,
}: CalculatorPageLayoutProps) {
  const path = `/${slug}`;

  const schemas = [
    buildWebAppSchema({
      name: appName,
      description: appDescription,
      path,
    }),
    buildFaqSchema(faqs),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: breadcrumbLabel, path },
    ]),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={schemas} />

      <Breadcrumb currentLabel={breadcrumbLabel} />

      <header className="mb-6 max-w-3xl">
        <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          {h1}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-base">
          {subtitle}
        </p>
      </header>

      <AdSlotTopBanner />

      {calculator}

      <RelatedCalculators currentSlug={slug} />

      <AdSlotNativeBanner />

      <article className="mt-8 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-8">
        {guideContent}
      </article>

      <AdSlotDisplayRectangle />

      <div className="mt-8">
        <FaqAccordion items={faqs} />
      </div>
    </div>
  );
}
