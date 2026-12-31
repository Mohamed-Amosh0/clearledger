import Link from "next/link";
import { Lock } from "lucide-react";
import { CALCULATORS, CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E5E7EB] bg-[#FFFFFF] text-sm text-[#4B5563]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="text-base font-bold text-[#111827]">{SITE_NAME}</p>
            <p className="mt-2 leading-relaxed">
              Independent personal finance and business calculators designed for
              transparent planning. Every formula executes locally in your
              browser—your figures are never uploaded, logged, or sold.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#065F46]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              100% Client-Side Browser Math
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Calculators
            </h2>
            <ul className="mt-3 space-y-2">
              {CALCULATORS.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    href={calc.href}
                    className="hover:text-[#065F46] hover:underline"
                  >
                    {calc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Publication &amp; Policies
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#065F46] hover:underline"
                >
                  About &amp; Formula Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#065F46] hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#065F46] hover:underline"
                >
                  Contact Support
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-[#065F46] hover:text-[#047857] hover:underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E5E7EB] pt-6 text-xs leading-relaxed text-[#4B5563]">
          <p>
            Disclaimer: Calculations provided by ClearLedger are for
            informational and educational planning purposes only and do not
            constitute professional financial, tax, or investment advice.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
