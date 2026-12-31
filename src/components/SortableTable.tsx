"use client";

import { useId, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronUp } from "lucide-react";

export interface TableColumn<T> {
  key: string;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
  sortValue?: (row: T) => number | string;
  render: (row: T) => React.ReactNode;
}

interface SortableTableProps<T> {
  caption: string;
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string | number;
  initialVisibleCount?: number;
}

const collator = new Intl.Collator("en-US", {
  numeric: true,
  sensitivity: "base",
});

export function SortableTable<T>({
  caption,
  columns,
  rows,
  rowKey,
  initialVisibleCount = 12,
}: SortableTableProps<T>) {
  const captionId = useId();
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"ascending" | "descending">("ascending");
  const [expanded, setExpanded] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const handleSort = (col: TableColumn<T>) => {
    if (!col.sortable) return;
    let nextDir: "ascending" | "descending" = "ascending";
    if (sortKey === col.key) {
      nextDir = sortDir === "ascending" ? "descending" : "ascending";
    }
    setSortKey(col.key);
    setSortDir(nextDir);
    setAnnouncement(`Sorted by ${col.label}, ${nextDir}, ${rows.length} rows`);
  };

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col || !col.sortValue) return rows;
    const factor = sortDir === "ascending" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === "number" && typeof bv === "number") {
        return factor * (av - bv);
      }
      return factor * collator.compare(String(av), String(bv));
    });
  }, [rows, columns, sortKey, sortDir]);

  const canExpand = sortedRows.length > initialVisibleCount;
  const visibleRows =
    canExpand && !expanded
      ? sortedRows.slice(0, initialVisibleCount)
      : sortedRows;

  return (
    <div className="space-y-3">
      <div
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
        className="max-h-[460px] overflow-auto rounded-md border border-[#E5E7EB] bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
      >
        <table className="w-full min-w-[540px] border-separate border-spacing-0 text-left text-sm">
          <caption id={captionId} className="sr-only">
            {caption}
          </caption>
          <thead className="sticky top-0 z-10 bg-[#FAF9F6]">
            <tr>
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                const alignClass =
                  col.align === "right" ? "text-right" : "text-left";
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={isSorted ? sortDir : undefined}
                    className={`border-b border-[#E5E7EB] text-xs font-semibold uppercase tracking-wider text-[#4B5563] ${
                      col.sortable ? "p-0" : "px-3.5 py-2.5"
                    } ${alignClass}`}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        aria-description="Sortable"
                        onClick={() => handleSort(col)}
                        className={`inline-flex min-h-[36px] w-full items-center gap-1 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4B5563] transition-colors hover:bg-[#ECFDF5]/60 hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#065F46] ${
                          col.align === "right" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <span>{col.label}</span>
                        {isSorted ? (
                          sortDir === "ascending" ? (
                            <ArrowUp className="h-3.5 w-3.5 shrink-0 text-[#065F46]" aria-hidden="true" />
                          ) : (
                            <ArrowDown className="h-3.5 w-3.5 shrink-0 text-[#065F46]" aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3 w-3 shrink-0 opacity-50" aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {visibleRows.map((row, idx) => (
              <tr
                key={rowKey(row, idx)}
                className="transition-colors hover:bg-[#FAF9F6]"
              >
                {columns.map((col, colIdx) => {
                  const alignClass =
                    col.align === "right"
                      ? "text-right tabular-nums"
                      : "text-left";
                  if (colIdx === 0) {
                    return (
                      <th
                        key={col.key}
                        scope="row"
                        className={`whitespace-nowrap px-3.5 py-2.5 font-semibold text-[#111827] ${alignClass}`}
                      >
                        {col.render(row)}
                      </th>
                    );
                  }
                  return (
                    <td
                      key={col.key}
                      className={`whitespace-nowrap px-3.5 py-2.5 text-[#111827] ${alignClass}`}
                    >
                      {col.render(row)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div role="status" className="sr-status">
        {announcement}
      </div>

      {canExpand && (
        <div className="flex items-center justify-between text-xs text-[#4B5563]">
          <span>
            Showing {visibleRows.length} of {sortedRows.length} rows
          </span>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 font-semibold text-[#065F46] hover:border-[#065F46] hover:bg-[#ECFDF5]/50"
          >
            {expanded ? (
              <>
                Show fewer rows
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                Show all {sortedRows.length} rows
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
