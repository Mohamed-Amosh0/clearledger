import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact ClearLedger — Support & Calculator Feedback",
  description:
    "Contact the ClearLedger team for formula questions, bug reports, or new financial calculator suggestions via email.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbSchema} />
      <Breadcrumb currentLabel="Contact" />

      <article className="space-y-6 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-10">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Contact {SITE_NAME}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Have a question about a formula, spotted a calculation edge case, or
            want to request a new personal finance or business worksheet? Reach
            us directly by email.
          </p>
        </header>

        <section className="rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#065F46]/20 bg-[#FFFFFF] text-[#065F46]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#065F46]">
                Support &amp; Editorial Email
              </h2>
              <p className="mt-1.5 text-base font-bold text-[#111827] break-all">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#065F46] hover:text-[#047857] underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p className="mt-2 text-xs text-[#4B5563]">
                Click the address above to open your default email client.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
              <MessageSquare className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
              What to Include
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
              If reporting a formula discrepancy, include the calculator name
              and the exact input values you used so we can reproduce the
              result quickly.
            </p>
          </div>
          <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
              <ShieldCheck className="h-4 w-4 text-[#065F46]" aria-hidden="true" />
              Privacy Reminder
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
              Please do not send sensitive account numbers, tax IDs, or personal
              banking statements via email. ClearLedger does not provide
              individual financial or tax advice.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
