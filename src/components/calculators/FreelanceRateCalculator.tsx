"use client";

import { useMemo, useState } from "react";
import { calculateFreelanceRate } from "@/lib/formulas";
import {
  downloadCsv,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "@/lib/format";
import { SliderNumberInput } from "@/components/SliderNumberInput";
import { ResultActions } from "@/components/ResultActions";
import { HorizontalBreakdownBar } from "@/components/Charts";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

interface RateTierRow {
  engagement: string;
  hours: number;
  minimumFee: number;
  suggestedFee: number;
}

export function FreelanceRateCalculator() {
  const [targetNetIncome, setTargetNetIncome] = useState(85000);
  const [annualExpenses, setAnnualExpenses] = useState(12000);
  const [taxRatePercent, setTaxRatePercent] = useState(28);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(26);
  const [vacationWeeks, setVacationWeeks] = useState(4);
  const [nonBillableBufferPercent, setNonBillableBufferPercent] = useState(15);

  const result = useMemo(
    () =>
      calculateFreelanceRate({
        targetNetIncome,
        annualExpenses,
        taxRatePercent,
        billableHoursPerWeek,
        vacationWeeks,
        nonBillableBufferPercent,
      }),
    [
      targetNetIncome,
      annualExpenses,
      taxRatePercent,
      billableHoursPerWeek,
      vacationWeeks,
      nonBillableBufferPercent,
    ]
  );

  const rateRows: RateTierRow[] = useMemo(
    () => [
      {
        engagement: "Hourly Rate",
        hours: 1,
        minimumFee: result.minimumHourlyRate,
        suggestedFee: result.suggestedHourlyRate,
      },
      {
        engagement: "Full Day Rate (8 hrs)",
        hours: 8,
        minimumFee: result.dayRate,
        suggestedFee: result.suggestedHourlyRate * 8,
      },
      {
        engagement: `Weekly Sprint (${billableHoursPerWeek} billable hrs)`,
        hours: billableHoursPerWeek,
        minimumFee: result.weeklyRate,
        suggestedFee: result.suggestedHourlyRate * billableHoursPerWeek,
      },
      {
        engagement: "Small Project (20 hrs)",
        hours: 20,
        minimumFee: result.projectRateSmall,
        suggestedFee: result.suggestedHourlyRate * 20,
      },
      {
        engagement: "Standard Project (40 hrs)",
        hours: 40,
        minimumFee: result.projectRateMedium,
        suggestedFee: result.suggestedHourlyRate * 40,
      },
      {
        engagement: "Large Project (80 hrs)",
        hours: 80,
        minimumFee: result.projectRateLarge,
        suggestedFee: result.suggestedHourlyRate * 80,
      },
      {
        engagement: "Monthly Retainer Target",
        hours: Math.round(result.billableHoursPerYear / 12),
        minimumFee: result.monthlyRetainer,
        suggestedFee: result.monthlyRetainer * (1 + nonBillableBufferPercent / 100),
      },
    ],
    [result, billableHoursPerWeek, nonBillableBufferPercent]
  );

  const columns: TableColumn<RateTierRow>[] = useMemo(
    () => [
      {
        key: "engagement",
        label: "Billing Tier",
        sortable: true,
        sortValue: (r) => r.engagement,
        render: (r) => r.engagement,
      },
      {
        key: "hours",
        label: "Billable Hours",
        align: "right",
        sortable: true,
        sortValue: (r) => r.hours,
        render: (r) => `${formatNumber(r.hours)} hrs`,
      },
      {
        key: "minimumFee",
        label: "Minimum Viable Rate",
        align: "right",
        sortable: true,
        sortValue: (r) => r.minimumFee,
        render: (r) => formatCurrency(r.minimumFee),
      },
      {
        key: "suggestedFee",
        label: `Suggested (+${nonBillableBufferPercent}% Buffer)`,
        align: "right",
        sortable: true,
        sortValue: (r) => r.suggestedFee,
        render: (r) => (
          <span className="font-semibold text-[#065F46]">
            {formatCurrency(r.suggestedFee)}
          </span>
        ),
      },
    ],
    [nonBillableBufferPercent]
  );

  const summaryText = [
    "ClearLedger — Freelance Rate Summary",
    `Target Annual Net Income: ${formatCurrency(targetNetIncome)}`,
    `Annual Business Expenses: ${formatCurrency(annualExpenses)}`,
    `Estimated Tax Rate: ${formatPercent(taxRatePercent, 0)}`,
    `Billable Schedule: ${billableHoursPerWeek} hrs/wk × ${result.workingWeeksPerYear} working weeks (${formatNumber(result.billableHoursPerYear)} billable hrs/yr)`,
    `Required Annual Gross Revenue: ${formatCurrency(result.grossAnnualRevenueNeeded)}`,
    `Minimum Viable Hourly Rate: ${formatCurrency(result.minimumHourlyRate)}/hr`,
    `Suggested Quoted Hourly Rate (+${nonBillableBufferPercent}% buffer): ${formatCurrency(result.suggestedHourlyRate)}/hr`,
    `Day Rate (8 hrs): ${formatCurrency(result.dayRate)}`,
    `Standard 40-Hour Project: ${formatCurrency(result.projectRateMedium)}`,
  ].join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      "clearledger-freelance-rate-card.csv",
      [
        "Billing Tier",
        "Billable Hours",
        "Minimum Viable Rate",
        `Suggested Rate (+${nonBillableBufferPercent}% Buffer)`,
      ],
      rateRows.map((r) => [
        r.engagement,
        r.hours,
        r.minimumFee.toFixed(2),
        r.suggestedFee.toFixed(2),
      ])
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section
          aria-label="Freelance rate inputs"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#111827]">
            Income &amp; Capacity Goals
          </h2>

          <div className="mt-5 space-y-5">
            <SliderNumberInput
              label="Target Annual Net Income"
              value={targetNetIncome}
              onChange={setTargetNetIncome}
              min={10000}
              max={350000}
              step={2500}
              prefix="$"
              helperText="Desired after-tax take-home pay."
            />

            <SliderNumberInput
              label="Annual Business Expenses"
              value={annualExpenses}
              onChange={setAnnualExpenses}
              min={0}
              max={100000}
              step={500}
              prefix="$"
              helperText="Software, health insurance, equipment, accounting, and insurance."
            />

            <SliderNumberInput
              label="Estimated Tax Rate"
              value={taxRatePercent}
              onChange={setTaxRatePercent}
              min={0}
              max={55}
              step={1}
              suffix="%"
              helperText="Combined income and self-employment tax rate."
            />

            <SliderNumberInput
              label="Billable Hours per Week"
              value={billableHoursPerWeek}
              onChange={setBillableHoursPerWeek}
              min={5}
              max={60}
              step={1}
              suffix="hrs"
              helperText="Exclude admin, sales, invoicing, and marketing hours."
            />

            <SliderNumberInput
              label="Unpaid Vacation & Holidays"
              value={vacationWeeks}
              onChange={setVacationWeeks}
              min={0}
              max={20}
              step={1}
              suffix="wks"
              helperText={`${result.workingWeeksPerYear} working weeks = ${formatNumber(result.billableHoursPerYear)} billable hours/year.`}
            />

            <SliderNumberInput
              label="Scope / Vacancy Buffer"
              value={nonBillableBufferPercent}
              onChange={setNonBillableBufferPercent}
              min={0}
              max={40}
              step={5}
              suffix="%"
              helperText="Margin for client gaps, late payments, and negotiation."
            />
          </div>
        </section>

        {/* Results */}
        <section
          aria-label="Freelance rate results"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Minimum Viable Hourly Rate
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatCurrency(result.minimumHourlyRate)}
                  <span className="text-lg font-medium text-[#4B5563]">/hr</span>
                </p>
                <p className="tabular-nums mt-1 text-xs font-medium text-[#065F46]">
                  Suggested quote with {nonBillableBufferPercent}% buffer:{" "}
                  {formatCurrency(result.suggestedHourlyRate)}/hr
                </p>
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
                csvLabel="Download CSV Rate Card"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Day Rate (8 hrs)
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.dayRate, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  40-Hr Project
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.projectRateMedium, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Gross Revenue Goal
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#065F46]">
                  {formatCurrency(result.grossAnnualRevenueNeeded, { decimals: 0 })}
                </p>
              </div>
            </div>

            <HorizontalBreakdownBar
              title="Annual Gross Revenue Allocation"
              segments={[
                {
                  label: "Take-Home Net Pay",
                  value: result.targetNetIncome,
                  color: "#065F46",
                },
                {
                  label: "Estimated Taxes",
                  value: result.estimatedAnnualTaxes,
                  color: "#111827",
                },
                {
                  label: "Business Overhead",
                  value: result.annualExpenses,
                  color: "#6B7280",
                },
              ]}
            />

            <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Annual Capacity Summary
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-[#4B5563]">Working Weeks</dt>
                  <dd className="tabular-nums font-bold text-[#111827]">
                    {result.workingWeeksPerYear} wks
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B5563]">Billable Hours</dt>
                  <dd className="tabular-nums font-bold text-[#111827]">
                    {formatNumber(result.billableHoursPerYear)} hrs
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B5563]">Monthly Target</dt>
                  <dd className="tabular-nums font-bold text-[#111827]">
                    {formatCurrency(result.monthlyRetainer, { decimals: 0 })}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4B5563]">Tax Reserve/Yr</dt>
                  <dd className="tabular-nums font-bold text-[#111827]">
                    {formatCurrency(result.estimatedAnnualTaxes, { decimals: 0 })}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </div>

      {/* Rate Card Table */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#111827]">
            Freelance Rate Card &amp; Project Pricing Tiers
          </h2>
          <p className="text-xs text-[#4B5563]">
            Compare baseline break-even rates against buffered client quotes.
          </p>
        </div>

        <SortableTable
          caption="Freelance hourly, daily, weekly, and project rate tiers"
          columns={columns}
          rows={rateRows}
          rowKey={(r) => r.engagement}
          initialVisibleCount={10}
        />
      </section>
    </div>
  );
}
