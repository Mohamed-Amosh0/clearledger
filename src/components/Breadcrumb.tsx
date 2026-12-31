import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  currentLabel: string;
}

export function Breadcrumb({ currentLabel }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4B5563]">
        <li>
          <Link href="/" className="hover:text-[#065F46] hover:underline">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" />
        </li>
        <li aria-current="page" className="text-[#111827]">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
