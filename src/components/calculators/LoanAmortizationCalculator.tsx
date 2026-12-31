"use client";

import { useMemo, useState } from "react";
import {
  calculateLoanAmortization,
  type AmortizationMonthRow,
  type AmortizationYearRow,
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
import {
  HorizontalBreakdownBar,
  StackedGrowthChart,
} from "@/components/Charts";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

export function LoanAmortizationCalculator() {
  const [loanAmount, setLoanAmount] = useState(320000);
  const [aprPercent, setAprPercent] = useState(6.25);
  const [termUnit, setTermUnit] = useState<"years" | "months">("years");
  const [termValue, setTermValue] = useState(30);
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState(150);
  const [scheduleView, setScheduleView] = useState<"yearly" | "monthly">("yearly");

  const result = useMemo(
    () =>
      calculateLoanAmortization({
        loanAmount,
        aprPercent,
        termValue,
        termUnit,
        extraMonthlyPayment,
      }),
    [loanAmount, aprPercent, termValue, termUnit, extraMonthlyPayment]
  );

  const handleUnitChange = (nextUnit: "years" | "months") => {
    if (nextUnit === termUnit) return;
    if (nextUnit === "months") {
      setTermValue(Math.max(1, Math.round(termValue * 12)));
    } else {
      setTermValue(Math.max(1, Math.round(termValue / 12)));
    }
    setTermUnit(nextUnit);
  };

  const chartData = useMemo(
    () =>
      result.yearlySchedule.map((row) => ({
        label: `Yr ${row.year}`,
        base: row.principalPaid,
        added: row.interestPaid,
        total: row.totalPayment,
      })),
    [result.yearlySchedule]
  );

  const yearlyColumns: TableColumn<AmortizationYearRow>[] = useMemo(
    () => [
      {
        key: "year",
        label: "Year",
        sortable: true,
        sortValue: (r) => r.year,
        render: (r) => `Year ${r.year}`,
      },
      {
        key: "totalPayment",
        label: "Total Paid",
        align: "right",
        sortable: true,
        sortValue: (r) => r.totalPayment,
        render: (r) => formatCurrency(r.totalPayment),
      },
      {
        key: "principalPaid",
        label: "Principal Paid",
        align: "right",
        sortable: true,
        sortValue: (r) => r.principalPaid,
        render: (r) => (
          <span className="font-medium text-[#065F46]">
            {formatCurrency(r.principalPaid)}
          </span>
        ),
      },
      {
        key: "interestPaid",
        label: "Interest Paid",
        align: "right",
        sortable: true,
        sortValue: (r) => r.interestPaid,
        render: (r) => formatCurrency(r.interestPaid),
      },
      {
        key: "endingBalance",
        label: "Ending Balance",
        align: "right",
        sortable: true,
        sortValue: (r) => r.endingBalance,
        render: (r) => (
          <span className="font-semibold text-[#111827]">
            {formatCurrency(r.endingBalance)}
          </span>
        ),
      },
    ],
    []
  );

  const monthlyColumns: TableColumn<AmortizationMonthRow>[] = useMemo(
    () => [
      {
        key: "month",
        label: "Month",
        sortable: true,
        sortValue: (r) => r.month,
        render: (r) => `#${r.month}`,
      },
      {
        key: "payment",
        label: "Payment",
        align: "right",
        sortable: true,
        sortValue: (r) => r.payment,
        render: (r) => formatCurrency(r.payment),
      },
      {
        key: "principal",
        label: "Principal",
        align: "right",
        sortable: true,
        sortValue: (r) => r.principal,
        render: (r) => (
          <span className="font-medium text-[#065F46]">
            {formatCurrency(r.principal)}
          </span>
        ),
      },
      {
        key: "interest",
        label: "Interest",
        align: "right",
        sortable: true,
        sortValue: (r) => r.interest,
        render: (r) => formatCurrency(r.interest),
      },
      {
        key: "remainingBalance",
        label: "Balance",
        align: "right",
        sortable: true,
        sortValue: (r) => r.remainingBalance,
        render: (r) => (
          <span className="font-semibold text-[#111827]">
            {formatCurrency(r.remainingBalance)}
          </span>
        ),
      },
    ],
    []
  );

  const summaryText = [
    "ClearLedger — Loan & Mortgage Amortization Summary",
    `Loan Amount: ${formatCurrency(loanAmount)}`,
    `APR: ${formatPercent(aprPercent)}`,
    `Original Term: ${formatMonthsToYearsMonths(result.originalMonths)}`,
    `Scheduled Monthly Payment (P&I): ${formatCurrency(result.monthlyPayment)}`,
    `Extra Monthly Principal Payment: ${formatCurrency(extraMonthlyPayment)}`,
    `Actual Payoff Time: ${formatMonthsToYearsMonths(result.actualMonths)} (${addMonthsToToday(result.actualMonths)})`,
    `Total Interest Paid: ${formatCurrency(result.totalInterest)}`,
    `Total Cost of Loan: ${formatCurrency(result.totalCost)}`,
    extraMonthlyPayment > 0
      ? `Interest Saved from Extra Payments: ${formatCurrency(result.interestSaved)} (${formatMonthsToYearsMonths(result.monthsSaved)} faster)`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      "clearledger-amortization-schedule.csv",
      [
        "Month",
        "Year",
        "Total Payment",
        "Principal Paid",
        "Interest Paid",
        "Extra Principal",
        "Remaining Balance",
        "Cumulative Interest",
      ],
      result.monthlySchedule.map((r) => [
        r.month,
        r.year,
        r.payment.toFixed(2),
        r.principal.toFixed(2),
        r.interest.toFixed(2),
        r.extraPayment.toFixed(2),
        r.remainingBalance.toFixed(2),
        r.cumulativeInterest.toFixed(2),
      ])
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section
          aria-label="Loan parameters"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#111827]">
            Loan Terms
          </h2>

          <div className="mt-5 space-y-5">
            <SliderNumberInput
              label="Loan Amount"
              value={loanAmount}
              onChange={setLoanAmount}
              min={1000}
              max={1500000}
              step={1000}
              prefix="$"
            />

            <SliderNumberInput
              label="Interest Rate (APR)"
              value={aprPercent}
              onChange={setAprPercent}
              min={0}
              max={25}
              step={0.05}
              suffix="%"
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#111827]">
                  Term Unit
                </span>
                <div
                  role="group"
                  aria-label="Loan term unit"
                  className="inline-flex rounded border border-[#E5E7EB] bg-[#FAF9F6] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => handleUnitChange("years")}
                    className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                      termUnit === "years"
                        ? "bg-[#065F46] text-[#FFFFFF]"
                        : "text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    Years
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUnitChange("months")}
                    className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                      termUnit === "months"
                        ? "bg-[#065F46] text-[#FFFFFF]"
                        : "text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    Months
                  </button>
                </div>
              </div>

              <SliderNumberInput
                label={termUnit === "years" ? "Loan Term (Years)" : "Loan Term (Months)"}
                value={termValue}
                onChange={setTermValue}
                min={1}
                max={termUnit === "years" ? 40 : 480}
                step={1}
                suffix={termUnit === "years" ? "yrs" : "mos"}
              />
            </div>

            <SliderNumberInput
              label="Extra Monthly Principal"
              value={extraMonthlyPayment}
              onChange={setExtraMonthlyPayment}
              min={0}
              max={5000}
              step={25}
              prefix="$"
              helperText="Applied directly to loan principal each month."
            />
          </div>
        </section>

        {/* Results */}
        <section
          aria-label="Loan payment results"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Scheduled Monthly Payment (P&amp;I)
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatCurrency(result.monthlyPayment)}
                </p>
                {extraMonthlyPayment > 0 && (
                  <p className="tabular-nums mt-1 text-xs font-medium text-[#065F46]">
                    Total monthly outflow with extra:{" "}
                    {formatCurrency(result.totalMonthlyWithExtra)}
                  </p>
                )}
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Total Interest
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.totalInterest, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Total Loan Cost
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.totalCost, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Payoff Target
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#065F46]">
                  {addMonthsToToday(result.actualMonths)}
                </p>
                <p className="text-[11px] text-[#4B5563]">
                  {formatMonthsToYearsMonths(result.actualMonths)}
                </p>
              </div>
            </div>

            {extraMonthlyPayment > 0 && result.interestSaved > 0 && (
              <div className="rounded border border-[#065F46]/30 bg-[#ECFDF5]/60 px-4 py-3 text-xs text-[#111827]">
                Adding{" "}
                <strong className="tabular-nums">
                  {formatCurrency(extraMonthlyPayment)}/mo
                </strong>{" "}
                saves{" "}
                <strong className="tabular-nums text-[#065F46]">
                  {formatCurrency(result.interestSaved)}
                </strong>{" "}
                in interest and shortens the loan by{" "}
                <strong className="tabular-nums text-[#065F46]">
                  {formatMonthsToYearsMonths(result.monthsSaved)}
                </strong>
                .
              </div>
            )}

            <HorizontalBreakdownBar
              title="Total Repayment Composition"
              segments={[
                { label: "Principal", value: loanAmount, color: "#111827" },
                {
                  label: "Total Interest",
                  value: result.totalInterest,
                  color: "#065F46",
                },
              ]}
            />

            <div className="border-t border-[#E5E7EB] pt-5">
              <StackedGrowthChart
                title="Annual Principal vs. Interest Payments"
                data={chartData}
                baseLabel="Principal Paid"
                addedLabel="Interest Paid"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Amortization Schedule */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#111827]">
              Amortization Schedule
            </h2>
            <p className="text-xs text-[#4B5563]">
              Toggle between annual rollups and month-by-month payments.
            </p>
          </div>
          <div
            role="group"
            aria-label="Schedule granularity"
            className="inline-flex rounded border border-[#E5E7EB] bg-[#FAF9F6] p-0.5"
          >
            <button
              type="button"
              onClick={() => setScheduleView("yearly")}
              className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                scheduleView === "yearly"
                  ? "bg-[#065F46] text-[#FFFFFF]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              Yearly ({result.yearlySchedule.length})
            </button>
            <button
              type="button"
              onClick={() => setScheduleView("monthly")}
              className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                scheduleView === "monthly"
                  ? "bg-[#065F46] text-[#FFFFFF]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              Monthly ({result.monthlySchedule.length})
            </button>
          </div>
        </div>

        {scheduleView === "yearly" ? (
          <SortableTable
            caption="Annual loan amortization schedule"
            columns={yearlyColumns}
            rows={result.yearlySchedule}
            rowKey={(r) => r.year}
            initialVisibleCount={10}
          />
        ) : (
          <SortableTable
            caption="Monthly loan amortization schedule"
            columns={monthlyColumns}
            rows={result.monthlySchedule}
            rowKey={(r) => r.month}
            initialVisibleCount={12}
          />
        )}
      </section>
    </div>
  );
}
