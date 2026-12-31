"use client";

import { useMemo, useState } from "react";
import {
  calculateSalaryBreakdown,
  type PayInputMode,
} from "@/lib/formulas";
import { downloadCsv, formatCurrency, formatNumber } from "@/lib/format";
import { SliderNumberInput } from "@/components/SliderNumberInput";
import { ResultActions } from "@/components/ResultActions";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

const MODES: { value: PayInputMode; label: string; defaultVal: number; max: number; step: number }[] = [
  { value: "annual", label: "Annual", defaultVal: 75000, max: 350000, step: 1000 },
  { value: "monthly", label: "Monthly", defaultVal: 6250, max: 30000, step: 100 },
  { value: "biweekly", label: "Biweekly", defaultVal: 2885, max: 15000, step: 50 },
  { value: "hourly", label: "Hourly", defaultVal: 36, max: 200, step: 0.5 },
];

interface PayRow {
  period: string;
  grossPay: number;
  hoursIncluded: number;
  formulaNote: string;
}

export function SalaryToHourlyCalculator() {
  const [mode, setMode] = useState<PayInputMode>("annual");
  const [amount, setAmount] = useState(75000);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);

  const activeConfig = MODES.find((m) => m.value === mode) ?? MODES[0];

  const handleModeSwitch = (nextMode: PayInputMode) => {
    if (nextMode === mode) return;
    const current = calculateSalaryBreakdown({
      amount,
      mode,
      hoursPerWeek,
      weeksPerYear,
    });
    const mapped =
      nextMode === "annual"
        ? Math.round(current.annual)
        : nextMode === "monthly"
          ? Math.round(current.monthly)
          : nextMode === "biweekly"
            ? Math.round(current.biweekly)
            : Number(current.hourly.toFixed(2));
    setMode(nextMode);
    setAmount(mapped);
  };

  const result = useMemo(
    () =>
      calculateSalaryBreakdown({
        amount,
        mode,
        hoursPerWeek,
        weeksPerYear,
      }),
    [amount, mode, hoursPerWeek, weeksPerYear]
  );

  const columns: TableColumn<PayRow>[] = useMemo(
    () => [
      {
        key: "period",
        label: "Pay Period",
        sortable: true,
        sortValue: (r) => r.period,
        render: (r) => r.period,
      },
      {
        key: "grossPay",
        label: "Pre-Tax Gross Pay",
        align: "right",
        sortable: true,
        sortValue: (r) => r.grossPay,
        render: (r) => (
          <span className="font-semibold text-[#065F46]">
            {formatCurrency(r.grossPay)}
          </span>
        ),
      },
      {
        key: "hoursIncluded",
        label: "Hours in Period",
        align: "right",
        sortable: true,
        sortValue: (r) => r.hoursIncluded,
        render: (r) => `${formatNumber(r.hoursIncluded, 1)} hrs`,
      },
      {
        key: "formulaNote",
        label: "Calculation Basis",
        sortable: false,
        render: (r) => <span className="text-[#4B5563]">{r.formulaNote}</span>,
      },
    ],
    []
  );

  const summaryText = [
    "ClearLedger — Salary to Hourly Paycheck Breakdown",
    `Schedule: ${hoursPerWeek} hours/week × ${weeksPerYear} weeks/year (${formatNumber(result.totalAnnualHours)} hours/year)`,
    `Annual Salary: ${formatCurrency(result.annual)}`,
    `Monthly Pay (12/yr): ${formatCurrency(result.monthly)}`,
    `Semi-Monthly Pay (24/yr): ${formatCurrency(result.semimonthly)}`,
    `Biweekly Paycheck (26/yr): ${formatCurrency(result.biweekly)}`,
    `Weekly Pay: ${formatCurrency(result.weekly)}`,
    `Daily Pay (5-day week): ${formatCurrency(result.daily)}`,
    `Hourly Rate: ${formatCurrency(result.hourly)}/hr`,
  ].join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      "clearledger-salary-breakdown.csv",
      ["Pay Period", "Pre-Tax Gross Pay", "Hours Included", "Calculation Basis"],
      result.rows.map((r) => [
        r.period,
        r.grossPay.toFixed(2),
        r.hoursIncluded.toFixed(2),
        r.formulaNote,
      ])
    );
  };

  // Visual bars comparing hourly, daily, weekly, biweekly, monthly against annual
  const barItems = [
    { label: "Monthly (×12)", value: result.monthly },
    { label: "Semi-Monthly (×24)", value: result.semimonthly },
    { label: "Biweekly (×26)", value: result.biweekly },
    { label: "Weekly", value: result.weekly },
  ];
  const maxBar = Math.max(...barItems.map((b) => b.value), 1);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section
          aria-label="Compensation inputs"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#111827]">
            Compensation &amp; Work Schedule
          </h2>

          <div className="mt-5 space-y-5">
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#111827]">
                Input Pay Period
              </span>
              <div
                role="group"
                aria-label="Input pay period"
                className="grid grid-cols-2 gap-1.5 rounded border border-[#E5E7EB] bg-[#FAF9F6] p-1 sm:grid-cols-4"
              >
                {MODES.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => handleModeSwitch(m.value)}
                    className={`rounded px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      mode === m.value
                        ? "bg-[#065F46] text-[#FFFFFF]"
                        : "text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <SliderNumberInput
              label={`${activeConfig.label} Gross Pay`}
              value={amount}
              onChange={setAmount}
              min={0}
              max={activeConfig.max}
              step={activeConfig.step}
              prefix="$"
            />

            <SliderNumberInput
              label="Hours per Week"
              value={hoursPerWeek}
              onChange={setHoursPerWeek}
              min={1}
              max={80}
              step={1}
              suffix="hrs"
            />

            <SliderNumberInput
              label="Working Weeks per Year"
              value={weeksPerYear}
              onChange={setWeeksPerYear}
              min={1}
              max={52}
              step={1}
              suffix="wks"
              helperText={`Total working hours per year: ${formatNumber(result.totalAnnualHours)} hours.`}
            />
          </div>
        </section>

        {/* Results */}
        <section
          aria-label="Converted pay results"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Equivalent Hourly Rate
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatCurrency(result.hourly)}
                  <span className="text-lg font-medium text-[#4B5563]">/hr</span>
                </p>
                <p className="tabular-nums mt-1 text-xs font-medium text-[#065F46]">
                  Annual Gross: {formatCurrency(result.annual)} &middot;{" "}
                  {formatNumber(result.totalAnnualHours)} hrs/yr
                </p>
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
                csvLabel="Download CSV Breakdown"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">Monthly</p>
                <p className="tabular-nums mt-1 text-base font-bold text-[#111827]">
                  {formatCurrency(result.monthly, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">Biweekly</p>
                <p className="tabular-nums mt-1 text-base font-bold text-[#111827]">
                  {formatCurrency(result.biweekly, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">Weekly</p>
                <p className="tabular-nums mt-1 text-base font-bold text-[#111827]">
                  {formatCurrency(result.weekly, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">Daily</p>
                <p className="tabular-nums mt-1 text-base font-bold text-[#111827]">
                  {formatCurrency(result.daily, { decimals: 0 })}
                </p>
              </div>
            </div>

            {/* Clean CSS horizontal pay-period comparison */}
            <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Paycheck Size by Pay Cycle (Pre-Tax)
              </p>
              <div className="space-y-2.5">
                {barItems.map((item) => {
                  const pct = Math.max(4, (item.value / maxBar) * 100);
                  return (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#4B5563]">
                          {item.label}
                        </span>
                        <span className="tabular-nums font-semibold text-[#111827]">
                          {formatCurrency(item.value)}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded bg-[#E5E7EB]">
                        <div
                          className="h-full rounded bg-[#065F46]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Full Breakdown Table */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#111827]">
            Complete Pre-Tax Paycheck Conversion Table
          </h2>
          <p className="text-xs text-[#4B5563]">
            All figures reflect gross pre-tax earnings based on {hoursPerWeek}{" "}
            hours/week and {weeksPerYear} working weeks/year.
          </p>
        </div>

        <SortableTable
          caption="Pre-tax salary to hourly conversion across all pay periods"
          columns={columns}
          rows={result.rows}
          rowKey={(r) => r.period}
          initialVisibleCount={10}
        />
      </section>
    </div>
  );
}
