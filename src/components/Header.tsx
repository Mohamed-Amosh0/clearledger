"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
import { CALCULATORS, SITE_NAME } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#111827] hover:text-[#065F46] transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#065F46] bg-[#ECFDF5] text-[#065F46]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight">
              {SITE_NAME}
            </span>
            <span className="text-[11px] font-medium text-[#4B5563]">
              Financial Calculators
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {CALCULATORS.map((calc) => {
            const active = pathname === calc.href;
            return (
              <Link
                key={calc.slug}
                href={calc.href}
                aria-current={active ? "page" : undefined}
                className={`rounded px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#ECFDF5] text-[#065F46]"
                    : "text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#111827]"
                }`}
              >
                {calc.shortTitle}
              </Link>
            );
          })}
          <span className="mx-1 h-4 w-px bg-[#E5E7EB]" aria-hidden="true" />
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={`rounded px-2.5 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/about"
                ? "bg-[#ECFDF5] text-[#065F46]"
                : "text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#111827]"
            }`}
          >
            Methodology
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded border border-[#E5E7EB] p-2 text-[#111827] hover:bg-[#FAF9F6] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-current={pathname === "/" ? "page" : undefined}
                className={`block rounded px-3 py-2 text-sm font-medium ${
                  pathname === "/"
                    ? "bg-[#ECFDF5] text-[#065F46]"
                    : "text-[#111827] hover:bg-[#FAF9F6]"
                }`}
              >
                All Calculators
              </Link>
            </li>
            {CALCULATORS.map((calc) => {
              const active = pathname === calc.href;
              return (
                <li key={calc.slug}>
                  <Link
                    href={calc.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded px-3 py-2 text-sm font-medium ${
                      active
                        ? "bg-[#ECFDF5] text-[#065F46]"
                        : "text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#111827]"
                    }`}
                  >
                    {calc.title}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-[#E5E7EB] pt-2 mt-2 flex gap-4 px-3">
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#4B5563] hover:text-[#065F46]"
              >
                About
              </Link>
              <Link
                href="/privacy-policy"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#4B5563] hover:text-[#065F46]"
              >
                Privacy
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#4B5563] hover:text-[#065F46]"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
