"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

interface ResultActionsProps {
  summaryText: string;
  onDownloadCsv: () => void;
  csvLabel?: string;
}

export function ResultActions({
  summaryText,
  onDownloadCsv,
  csvLabel = "Download CSV Schedule",
}: ResultActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = summaryText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#065F46] hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#065F46]" aria-hidden="true" />
            Copied Summary
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy Summary
          </>
        )}
      </button>

      <button
        type="button"
        onClick={onDownloadCsv}
        className="inline-flex items-center gap-1.5 rounded border border-[#065F46] bg-[#065F46] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#047857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        {csvLabel}
      </button>
    </div>
  );
}
