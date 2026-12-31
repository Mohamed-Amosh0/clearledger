"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  calculateDebtComparison,
  type DebtItem,
  type DebtPayoffOrderEntry,
} from "@/lib/formulas";
import {
  addMonthsToToday,
  downloadCsv,
  formatCurrency,
  formatMonthsToYearsMonths,
  formatPercent,
} from "@/lib/format";
import { SliderNumberInput } from "@/components/SliderNumberInput";
import { ResultActions } from "@/components/ResultActions";
import { DualCurveChart } from "@/components/Charts";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

const INITIAL_DEBTS: DebtItem[] = [
  { id: "d1", name: "Credit Card A", balance: 4200, apr: 22.9, minPayment: 110 },
  { id: "d2", name: "Auto Loan", balance: 11500, apr: 6.4, minPayment: 285 },
  { id: "d3", name: "Store Card", balance: 1800, apr: 26.5, minPayment: 60 },
  { id: "d4", name: "Student Loan", balance: 8400, apr: 5.2, minPayment: 120 },
];

export function DebtPayoffCalculator() {
  const [debts, setDebts] = useState<DebtItem[]>(INITIAL_DEBTS);
  const [extraMonthlyBudget, setExtraMonthlyBudget] = useState(300);
  const [activeTableStrategy, setActiveTableStrategy] = useState<
    "avalanche" | "snowball"
  >("avalanche");

  const result = useMemo(
    () => calculateDebtComparison(debts, extraMonthlyBudget),
    [debts, extraMonthlyBudget]
  );

  const updateDebt = (
    id: string,
    field: keyof Omit<DebtItem, "id">,
    value: string | number
  ) => {
    setDebts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  const addDebt = () => {
    setDebts((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        name: `Debt ${prev.length + 1}`,
        balance: 2500,
        apr: 14.9,
        minPayment: 75,
      },
    ]);
  };

  const removeDebt = (id: string) => {
    setDebts((prev) => (prev.length > 1 ? prev.filter((d) => d.id !== id) : prev));
  };

  const curveData = useMemo(() => {
    const maxLen = Math.max(
      result.avalanche.timeline.length,
      result.snowball.timeline.length
    );
    const points = [];
    for (let i = 0; i < maxLen; i++) {
      const av = result.avalanche.timeline[i];
      const sn = result.snowball.timeline[i];
      points.push({
        xLabel: `Mo ${i}`,
        primary: av ? av.remainingBalance : 0,
        secondary: sn ? sn.remainingBalance : 0,
      });
    }
    return points;
  }, [result]);

  const activeOrder =
    activeTableStrategy === "avalanche"
      ? result.avalanche.payoffOrder
      : result.snowball.payoffOrder;

  const columns: TableColumn<DebtPayoffOrderEntry>[] = useMemo(
    () => [
      {
        key: "name",
        label: "Account",
        sortable: true,
        sortValue: (r) => r.name,
        render: (r) => r.name,
      },
      {
        key: "originalBalance",
        label: "Starting Balance",
        align: "right",
        sortable: true,
        sortValue: (r) => r.originalBalance,
        render: (r) => formatCurrency(r.originalBalance),
      },
      {
        key: "apr",
        label: "APR",
        align: "right",
        sortable: true,
        sortValue: (r) => r.apr,
        render: (r) => formatPercent(r.apr),
      },
      {
        key: "payoffMonth",
        label: "Payoff Date",
        align: "right",
        sortable: true,
        sortValue: (r) => r.payoffMonth,
        render: (r) => (
          <span className="font-semibold text-[#065F46]">
            {addMonthsToToday(r.payoffMonth)} ({r.payoffMonth} mo)
          </span>
        ),
      },
      {
        key: "totalInterestPaid",
        label: "Interest Paid",
        align: "right",
        sortable: true,
        sortValue: (r) => r.totalInterestPaid,
        render: (r) => formatCurrency(r.totalInterestPaid),
      },
    ],
    []
  );

  const summaryText = [
    "ClearLedger — Debt Snowball vs. Avalanche Summary",
    `Total Starting Debt: ${formatCurrency(result.totalStartingDebt)} across ${debts.length} accounts`,
    `Total Monthly Budget: ${formatCurrency(result.totalMonthlyBudget)} (${formatCurrency(result.totalMinimumPayment)} minimums + ${formatCurrency(extraMonthlyBudget)} extra)`,
    `Debt Avalanche (Highest APR First): ${formatMonthsToYearsMonths(result.avalanche.monthsToPayoff)} (${addMonthsToToday(result.avalanche.monthsToPayoff)}), Total Interest: ${formatCurrency(result.avalanche.totalInterest)}`,
    `Debt Snowball (Smallest Balance First): ${formatMonthsToYearsMonths(result.snowball.monthsToPayoff)} (${addMonthsToToday(result.snowball.monthsToPayoff)}), Total Interest: ${formatCurrency(result.snowball.totalInterest)}`,
    `Interest Saved with Avalanche: ${formatCurrency(Math.max(0, result.interestSavedByAvalanche))}`,
  ].join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      `clearledger-debt-${activeTableStrategy}-schedule.csv`,
      [
        "Strategy",
        "Account",
        "Starting Balance",
        "APR (%)",
        "Payoff Month",
        "Estimated Payoff Date",
        "Total Interest Paid",
      ],
      activeOrder.map((r) => [
        activeTableStrategy,
        r.name,
        r.originalBalance.toFixed(2),
        r.apr.toFixed(2),
        r.payoffMonth,
        addMonthsToToday(r.payoffMonth),
        r.totalInterestPaid.toFixed(2),
      ])
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section
          aria-label="Debt accounts and budget"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
            <h2 className="text-base font-bold text-[#111827]">
              Your Debts ({debts.length})
            </h2>
            <button
              type="button"
              onClick={addDebt}
              className="inline-flex items-center gap-1 rounded border border-[#065F46] bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46] hover:bg-[#065F46] hover:text-[#FFFFFF] transition-colors"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Debt
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {debts.map((debt, idx) => (
              <div
                key={debt.id}
                className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <input
                    type="text"
                    aria-label={`Debt ${idx + 1} name`}
                    value={debt.name}
                    onChange={(e) => updateDebt(debt.id, "name", e.target.value)}
                    className="w-full rounded border border-[#D1D5DB] bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#111827] focus:border-[#065F46] focus:outline-none"
                  />
                  {debts.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDebt(debt.id)}
                      aria-label={`Remove ${debt.name}`}
                      className="rounded p-1 text-[#4B5563] hover:bg-[#E5E7EB] hover:text-[#B91C1C]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label
                      htmlFor={`bal-${debt.id}`}
                      className="block text-[11px] font-medium text-[#4B5563]"
                    >
                      Balance ($)
                    </label>
                    <input
                      id={`bal-${debt.id}`}
                      type="number"
                      min={0}
                      step={50}
                      value={debt.balance}
                      onChange={(e) =>
                        updateDebt(debt.id, "balance", Number(e.target.value) || 0)
                      }
                      className="tabular-nums mt-0.5 w-full rounded border border-[#D1D5DB] bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#111827] focus:border-[#065F46] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`apr-${debt.id}`}
                      className="block text-[11px] font-medium text-[#4B5563]"
                    >
                      APR (%)
                    </label>
                    <input
                      id={`apr-${debt.id}`}
                      type="number"
                      min={0}
                      max={60}
                      step={0.1}
                      value={debt.apr}
                      onChange={(e) =>
                        updateDebt(debt.id, "apr", Number(e.target.value) || 0)
                      }
                      className="tabular-nums mt-0.5 w-full rounded border border-[#D1D5DB] bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#111827] focus:border-[#065F46] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`min-${debt.id}`}
                      className="block text-[11px] font-medium text-[#4B5563]"
                    >
                      Min/Mo ($)
                    </label>
                    <input
                      id={`min-${debt.id}`}
                      type="number"
                      min={0}
                      step={5}
                      value={debt.minPayment}
                      onChange={(e) =>
                        updateDebt(
                          debt.id,
                          "minPayment",
                          Number(e.target.value) || 0
                        )
                      }
                      className="tabular-nums mt-0.5 w-full rounded border border-[#D1D5DB] bg-[#FFFFFF] px-2 py-1 text-xs font-semibold text-[#111827] focus:border-[#065F46] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-[#E5E7EB] pt-5">
            <SliderNumberInput
              label="Extra Monthly Payoff Budget"
              value={extraMonthlyBudget}
              onChange={setExtraMonthlyBudget}
              min={0}
              max={3000}
              step={25}
              prefix="$"
              helperText={`Total monthly commitment: ${formatCurrency(result.totalMonthlyBudget)} (${formatCurrency(result.totalMinimumPayment)} minimums + ${formatCurrency(extraMonthlyBudget)} extra).`}
            />
          </div>
        </section>

        {/* Results */}
        <section
          aria-label="Debt strategy comparison"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Avalanche Interest Savings vs. Snowball
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatCurrency(Math.max(0, result.interestSavedByAvalanche))}
                </p>
                <p className="mt-1 text-xs font-medium text-[#065F46]">
                  {result.monthsSavedByAvalanche > 0
                    ? `Avalanche also finishes ${formatMonthsToYearsMonths(result.monthsSavedByAvalanche)} earlier.`
                    : "Both strategies finish in the same month; Avalanche minimizes interest cost."}
                </p>
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
              />
            </div>

            {(result.avalanche.neverPayoffWarning ||
              result.snowball.neverPayoffWarning) && (
              <div className="rounded border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
                Warning: Monthly minimums plus extra budget are too low to cover
                accruing monthly interest on at least one account. Increase your
                monthly payment to reach payoff.
              </div>
            )}

            {/* Side-by-side comparison cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded border border-[#065F46] bg-[#FAF9F6] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Debt Avalanche
                  </h3>
                  <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#065F46]">
                    Highest APR First
                  </span>
                </div>
                <dl className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Debt-Free Date</dt>
                    <dd className="tabular-nums font-bold text-[#065F46]">
                      {addMonthsToToday(result.avalanche.monthsToPayoff)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Time to Payoff</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatMonthsToYearsMonths(result.avalanche.monthsToPayoff)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Total Interest</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatCurrency(result.avalanche.totalInterest)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Total Repaid</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatCurrency(result.avalanche.totalPaid)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#111827]">
                    Debt Snowball
                  </h3>
                  <span className="rounded bg-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold text-[#111827]">
                    Lowest Balance First
                  </span>
                </div>
                <dl className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Debt-Free Date</dt>
                    <dd className="tabular-nums font-bold text-[#111827]">
                      {addMonthsToToday(result.snowball.monthsToPayoff)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Time to Payoff</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatMonthsToYearsMonths(result.snowball.monthsToPayoff)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Total Interest</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatCurrency(result.snowball.totalInterest)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4B5563]">Total Repaid</dt>
                    <dd className="tabular-nums font-semibold text-[#111827]">
                      {formatCurrency(result.snowball.totalPaid)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] pt-5">
              <DualCurveChart
                title="Remaining Total Balance Over Time (Avalanche vs. Snowball)"
                data={curveData}
                primaryLabel="Avalanche Balance"
                secondaryLabel="Snowball Balance"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Payoff Order Table */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#111827]">
              Account Payoff Order &amp; Interest Ledger
            </h2>
            <p className="text-xs text-[#4B5563]">
              Inspect when each account reaches a zero balance under either method.
            </p>
          </div>
          <div
            role="group"
            aria-label="Payoff strategy table view"
            className="inline-flex rounded border border-[#E5E7EB] bg-[#FAF9F6] p-0.5"
          >
            <button
              type="button"
              onClick={() => setActiveTableStrategy("avalanche")}
              className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                activeTableStrategy === "avalanche"
                  ? "bg-[#065F46] text-[#FFFFFF]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              Avalanche Order
            </button>
            <button
              type="button"
              onClick={() => setActiveTableStrategy("snowball")}
              className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                activeTableStrategy === "snowball"
                  ? "bg-[#065F46] text-[#FFFFFF]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              Snowball Order
            </button>
          </div>
        </div>

        <SortableTable
          caption="Account payoff order and interest breakdown"
          columns={columns}
          rows={activeOrder}
          rowKey={(r) => r.id}
          initialVisibleCount={10}
        />
      </section>
    </div>
  );
}
