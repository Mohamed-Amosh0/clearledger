import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Local Browser Calculations | ClearLedger",
  description:
    "ClearLedger Privacy Policy: all financial inputs and calculations run locally in your browser and are never transmitted, logged, or stored on any server.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={breadcrumbSchema} />
      <Breadcrumb currentLabel="Privacy Policy" />

      <article className="space-y-6 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 sm:p-10 text-sm leading-relaxed text-[#4B5563]">
        <header className="border-b border-[#E5E7EB] pb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium text-[#4B5563]">
            Effective Date: December 31, 2026
          </p>
        </header>

        <section className="rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5 text-[#111827]">
          <h2 className="text-base font-bold text-[#065F46]">
            Plain-English Privacy Summary
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed">
            Every calculator on {SITE_NAME} runs 100% locally in your web
            browser using client-side JavaScript. None of the financial numbers
            you enter—including salaries, loan balances, debts, expenses, or
            business pricing—are ever transmitted to a backend server, saved to
            a database, or shared with third parties.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111827]">
            1. Local-Only Calculation Processing
          </h2>
          <p>
            {SITE_NAME} is deployed as a static web application with no user
            accounts, login system, or remote calculation API. When you adjust a
            slider, enter a balance, copy a summary, or download a CSV file, all
            computation and file generation occur strictly inside your
            device&apos;s browser memory. Closing or refreshing the page resets
            your inputs.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111827]">
            2. Information We Do Not Collect
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>We do not collect names, email addresses, or account profiles to use any calculator.</li>
            <li>We do not log or store financial figures entered into any worksheet.</li>
            <li>We do not sell personal financial data to lenders, brokers, or marketing networks.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111827]">
            3. Static Hosting &amp; Standard Server Logs
          </h2>
          <p>
            Like any static website served over a content delivery network (CDN),
            our hosting infrastructure may temporarily process standard technical
            request metadata (such as IP address, browser user-agent, requested
            page path, and timestamp) strictly to deliver pages reliably and
            protect against automated abuse.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111827]">
            4. Advertising &amp; Third-Party Links
          </h2>
          <p>
            To keep {SITE_NAME} free to use, the site may display clearly
            separated display advertisements in the future. Third-party ad
            partners, if enabled, operate under their own privacy policies and
            may use cookies subject to your browser settings and regional
            consent preferences. Ad scripts never have access to your calculator
            inputs.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#111827]">
            5. Direct Email Correspondence
          </h2>
          <p>
            If you choose to email us directly at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#065F46] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            , we use your email address solely to reply to your inquiry and do
            not add you to any marketing list.
          </p>
        </section>
      </article>
    </div>
  );
}
