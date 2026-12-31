"use client";

import { useMemo, useState } from "react";
import {
  calculateCompoundInterest,
  type CompoundingFrequency,
  type CompoundYearRow,
} from "@/lib/formulas";
import { downloadCsv, formatCurrency, formatPercent } from "@/lib/format";
import { SliderNumberInput } from "@/components/SliderNumberInput";
import { ResultActions } from "@/components/ResultActions";
import { StackedGrowthChart, HorizontalBreakdownBar } from "@/components/Charts";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

const FREQUENCIES: { value: CompoundingFrequency; label: string }[] = [
  { value: "daily", label: "Daily (365/yr)" },
  { value: "monthly", label: "Monthly (12/yr)" },
  { value: "quarterly", label: "Quarterly (4/yr)" },
  { value: "annually", label: "Annually (1/yr)" },
];

export function CompoundInterestCalculator() {
  const [initialDeposit, setInitialDeposit] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [annualRatePercent, setAnnualRatePercent] = useState(7.5);
  const [compounding, setCompounding] = useState<CompoundingFrequency>("monthly");
  const [years, setYears] = useState(20);

  const result = useMemo(
    () =>
      calculateCompoundInterest({
        initialDeposit,
        monthlyContribution,
        annualRatePercent,
        compounding,
        years,
      }),
    [initialDeposit, monthlyContribution, annualRatePercent, compounding, years]
  );

  const chartData = useMemo(
    () =>
      result.schedule.map((row) => ({
        label: `Yr ${row.year}`,
        base: row.totalContributions,
        added: row.totalInterest,
        total: row.endingBalance,
      })),
    [result.schedule]
  );

  const columns: TableColumn<CompoundYearRow>[] = useMemo(
    () => [
      {
        key: "year",
        label: "Year",
        sortable: true,
        sortValue: (r) => r.year,
        render: (r) => `Year ${r.year}`,
      },
      {
        key: "startingBalance",
        label: "Starting Balance",
        align: "right",
        sortable: true,
        sortValue: (r) => r.startingBalance,
        render: (r) => formatCurrency(r.startingBalance),
      },
      {
        key: "yearlyContributions",
        label: "Yearly Deposits",
        align: "right",
        sortable: true,
        sortValue: (r) => r.yearlyContributions,
        render: (r) => formatCurrency(r.yearlyContributions),
      },
      {
        key: "yearlyInterest",
        label: "Interest Earned",
        align: "right",
        sortable: true,
        sortValue: (r) => r.yearlyInterest,
        render: (r) => (
          <span className="font-medium text-[#065F46]">
            {formatCurrency(r.yearlyInterest)}
          </span>
        ),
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

  const summaryText = [
    "ClearLedger — Compound Interest Summary",
    `Initial Deposit: ${formatCurrency(initialDeposit)}`,
    `Monthly Contribution: ${formatCurrency(monthlyContribution)}`,
    `Annual Rate: ${formatPercent(annualRatePercent)} (${compounding} compounding, APY ${formatPercent(result.effectiveAnnualRate)})`,
    `Time Horizon: ${years} years`,
    `Projected Ending Balance: ${formatCurrency(result.endingBalance)}`,
    `Total Principal Contributed: ${formatCurrency(result.totalPrincipal)}`,
    `Total Compound Interest Earned: ${formatCurrency(result.totalInterest)}`,
  ].join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      `clearledger-compound-interest-${years}yr.csv`,
      [
        "Year",
        "Starting Balance",
        "Yearly Contributions",
        "Yearly Interest",
        "Cumulative Contributions",
        "Cumulative Interest",
        "Ending Balance",
      ],
      result.schedule.map((r) => [
        r.year,
        r.startingBalance.toFixed(2),
        r.yearlyContributions.toFixed(2),
        r.yearlyInterest.toFixed(2),
        r.totalContributions.toFixed(2),
        r.totalInterest.toFixed(2),
        r.endingBalance.toFixed(2),
      ])
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs Card */}
        <section
          aria-label="Calculator inputs"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#111827]">
            Investment Parameters
          </h2>

          <div className="mt-5 space-y-5">
            <SliderNumberInput
              label="Initial Deposit"
              value={initialDeposit}
              onChange={setInitialDeposit}
              min={0}
              max={250000}
              step={500}
              prefix="$"
            />

            <SliderNumberInput
              label="Monthly Contribution"
              value={monthlyContribution}
              onChange={setMonthlyContribution}
              min={0}
              max={10000}
              step={50}
              prefix="$"
            />

            <SliderNumberInput
              label="Annual Interest Rate"
              value={annualRatePercent}
              onChange={setAnnualRatePercent}
              min={0}
              max={20}
              step={0.1}
              suffix="%"
              helperText={`Effective Annual Yield (APY): ${formatPercent(result.effectiveAnnualRate)}`}
            />

            <SliderNumberInput
              label="Investment Horizon"
              value={years}
              onChange={setYears}
              min={1}
              max={50}
              step={1}
              suffix="yrs"
            />

            <div className="space-y-2">
              <label
                htmlFor="compounding-select"
                className="block text-sm font-semibold text-[#111827]"
              >
                Compounding Frequency
              </label>
              <select
                id="compounding-select"
                value={compounding}
                onChange={(e) =>
                  setCompounding(e.target.value as CompoundingFrequency)
                }
                className="w-full rounded border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-2 text-sm font-medium text-[#111827] focus:border-[#065F46] focus:outline-none focus:ring-1 focus:ring-[#065F46]"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Results Card */}
        <section
          aria-label="Projected investment results"
          className="flex flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Projected Ending Balance ({years}{" "}
                  {years === 1 ? "Year" : "Years"})
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatCurrency(result.endingBalance)}
                </p>
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Initial Deposit
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(initialDeposit, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Monthly Contributions
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.totalContributionsOnly, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Total Interest Earned
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#065F46]">
                  {formatCurrency(result.totalInterest, { decimals: 0 })}
                </p>
              </div>
            </div>

            <HorizontalBreakdownBar
              title="Ending Balance Composition"
              segments={[
                {
                  label: "Total Principal",
                  value: result.totalPrincipal,
                  color: "#111827",
                },
                {
                  label: "Compound Interest",
                  value: result.totalInterest,
                  color: "#065F46",
                },
              ]}
            />

            <div className="border-t border-[#E5E7EB] pt-5">
              <StackedGrowthChart
                title="Principal vs. Compound Interest by Year"
                data={chartData}
                baseLabel="Total Principal"
                addedLabel="Interest Earned"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Year-by-Year Ledger Table */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#111827]">
              Year-by-Year Compound Growth Schedule
            </h2>
            <p className="text-xs text-[#4B5563]">
              Click any column header to sort the annual ledger.
            </p>
          </div>
          <span className="tabular-nums text-xs font-medium text-[#4B5563]">
            {result.schedule.length} annual periods
          </span>
        </div>

        <SortableTable
          caption="Year-by-year compound interest growth schedule"
          columns={columns}
          rows={result.schedule}
          rowKey={(r) => r.year}
          initialVisibleCount={10}
        />
      </section>
    </div>
  );
}
