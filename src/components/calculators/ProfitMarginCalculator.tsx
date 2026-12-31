"use client";

import { useMemo, useState } from "react";
import { calculateProfitMargin } from "@/lib/formulas";
import {
  downloadCsv,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "@/lib/format";
import { SliderNumberInput } from "@/components/SliderNumberInput";
import { ResultActions } from "@/components/ResultActions";
import { HorizontalBreakdownBar, StackedGrowthChart } from "@/components/Charts";
import { SortableTable, type TableColumn } from "@/components/SortableTable";

interface VolumeScenarioRow {
  units: number;
  revenue: number;
  totalCost: number;
  netProfit: number;
  netMarginPercent: number;
}

export function ProfitMarginCalculator() {
  const [costPerUnit, setCostPerUnit] = useState(28);
  const [sellingPricePerUnit, setSellingPricePerUnit] = useState(65);
  const [quantity, setQuantity] = useState(250);
  const [fixedCosts, setFixedCosts] = useState(2500);

  const result = useMemo(
    () =>
      calculateProfitMargin({
        costPerUnit,
        sellingPricePerUnit,
        quantity,
        fixedCosts,
      }),
    [costPerUnit, sellingPricePerUnit, quantity, fixedCosts]
  );

  const chartData = useMemo(
    () =>
      result.volumeScenarios.map((s) => ({
        label: `${s.units}u`,
        base: s.totalCost,
        added: Math.max(0, s.netProfit),
        total: Math.max(s.revenue, s.totalCost),
      })),
    [result.volumeScenarios]
  );

  const columns: TableColumn<VolumeScenarioRow>[] = useMemo(
    () => [
      {
        key: "units",
        label: "Units Sold",
        sortable: true,
        sortValue: (r) => r.units,
        render: (r) => (
          <span>
            {formatNumber(r.units)}
            {result.breakEvenUnits === r.units && (
              <span className="ml-2 rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[10px] font-semibold text-[#065F46]">
                Break-Even
              </span>
            )}
          </span>
        ),
      },
      {
        key: "revenue",
        label: "Total Revenue",
        align: "right",
        sortable: true,
        sortValue: (r) => r.revenue,
        render: (r) => formatCurrency(r.revenue),
      },
      {
        key: "totalCost",
        label: "Total Cost (COGS + Fixed)",
        align: "right",
        sortable: true,
        sortValue: (r) => r.totalCost,
        render: (r) => formatCurrency(r.totalCost),
      },
      {
        key: "netProfit",
        label: "Net Profit",
        align: "right",
        sortable: true,
        sortValue: (r) => r.netProfit,
        render: (r) => (
          <span
            className={`font-semibold ${
              r.netProfit >= 0 ? "text-[#065F46]" : "text-[#B91C1C]"
            }`}
          >
            {formatCurrency(r.netProfit)}
          </span>
        ),
      },
      {
        key: "netMarginPercent",
        label: "Net Margin",
        align: "right",
        sortable: true,
        sortValue: (r) => r.netMarginPercent,
        render: (r) => formatPercent(r.netMarginPercent),
      },
    ],
    [result.breakEvenUnits]
  );

  const summaryText = [
    "ClearLedger — Profit Margin, Markup & Break-Even Summary",
    `Cost of Goods (COGS) per Unit: ${formatCurrency(costPerUnit)}`,
    `Selling Price per Unit: ${formatCurrency(sellingPricePerUnit)}`,
    `Quantity: ${formatNumber(quantity)} units`,
    `Fixed Overhead Costs: ${formatCurrency(fixedCosts)}`,
    `Gross Profit Margin: ${formatPercent(result.grossMarginPercent)}`,
    `Markup Percentage: ${formatPercent(result.markupPercent)}`,
    `Total Revenue: ${formatCurrency(result.totalRevenue)}`,
    `Gross Profit: ${formatCurrency(result.grossProfit)}`,
    `Net Profit (after fixed costs): ${formatCurrency(result.netProfit)} (${formatPercent(result.netMarginPercent)} net margin)`,
    `Break-Even Volume: ${
      result.breakEvenUnits !== null
        ? `${formatNumber(result.breakEvenUnits)} units (${formatCurrency(result.breakEvenRevenue ?? 0)})`
        : "N/A (selling price must exceed unit cost)"
    }`,
  ].join("\n");

  const handleDownloadCsv = () => {
    downloadCsv(
      "clearledger-profit-margin-scenarios.csv",
      [
        "Units Sold",
        "Total Revenue",
        "Total Cost",
        "Net Profit",
        "Net Margin (%)",
      ],
      result.volumeScenarios.map((r) => [
        r.units,
        r.revenue.toFixed(2),
        r.totalCost.toFixed(2),
        r.netProfit.toFixed(2),
        r.netMarginPercent.toFixed(2),
      ])
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section
          aria-label="Pricing and cost inputs"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <h2 className="border-b border-[#E5E7EB] pb-3 text-base font-bold text-[#111827]">
            Unit Economics &amp; Volume
          </h2>

          <div className="mt-5 space-y-5">
            <SliderNumberInput
              label="Cost of Goods (COGS / Unit)"
              value={costPerUnit}
              onChange={setCostPerUnit}
              min={0}
              max={1000}
              step={1}
              prefix="$"
            />

            <SliderNumberInput
              label="Selling Price (per Unit)"
              value={sellingPricePerUnit}
              onChange={setSellingPricePerUnit}
              min={0}
              max={2000}
              step={1}
              prefix="$"
            />

            <SliderNumberInput
              label="Unit Volume (Quantity)"
              value={quantity}
              onChange={setQuantity}
              min={1}
              max={5000}
              step={10}
              suffix="units"
            />

            <SliderNumberInput
              label="Fixed Overhead Costs"
              value={fixedCosts}
              onChange={setFixedCosts}
              min={0}
              max={50000}
              step={100}
              prefix="$"
              helperText="Rent, marketing, software, or setup costs used to compute break-even."
            />
          </div>
        </section>

        {/* Results */}
        <section
          aria-label="Profitability results"
          className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-md border border-[#065F46]/25 bg-[#ECFDF5] p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                  Gross Profit Margin
                </p>
                <p className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                  {formatPercent(result.grossMarginPercent)}
                </p>
                <p className="tabular-nums mt-1 text-xs font-medium text-[#065F46]">
                  Markup: {formatPercent(result.markupPercent)} &middot; Unit
                  Profit: {formatCurrency(result.unitProfit)}
                </p>
              </div>
              <ResultActions
                summaryText={summaryText}
                onDownloadCsv={handleDownloadCsv}
                csvLabel="Download CSV Breakdown"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Total Revenue
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {formatCurrency(result.totalRevenue, { decimals: 0 })}
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Net Profit
                </p>
                <p
                  className={`tabular-nums mt-1 text-lg font-bold ${
                    result.netProfit >= 0 ? "text-[#065F46]" : "text-[#B91C1C]"
                  }`}
                >
                  {formatCurrency(result.netProfit, { decimals: 0 })}
                </p>
                <p className="tabular-nums text-[11px] text-[#4B5563]">
                  {formatPercent(result.netMarginPercent)} net margin
                </p>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#FAF9F6] p-3.5">
                <p className="text-xs font-medium text-[#4B5563]">
                  Break-Even Point
                </p>
                <p className="tabular-nums mt-1 text-lg font-bold text-[#111827]">
                  {result.breakEvenUnits !== null
                    ? `${formatNumber(result.breakEvenUnits)} units`
                    : "Unprofitable"}
                </p>
                {result.breakEvenRevenue !== null && (
                  <p className="tabular-nums text-[11px] text-[#4B5563]">
                    {formatCurrency(result.breakEvenRevenue, { decimals: 0 })} rev
                  </p>
                )}
              </div>
            </div>

            <HorizontalBreakdownBar
              title="Revenue Breakdown at Current Volume"
              segments={[
                {
                  label: "COGS",
                  value: result.totalCogs,
                  color: "#111827",
                },
                {
                  label: "Fixed Costs",
                  value: fixedCosts,
                  color: "#6B7280",
                },
                {
                  label: "Net Profit",
                  value: Math.max(0, result.netProfit),
                  color: "#065F46",
                },
              ]}
            />

            <div className="border-t border-[#E5E7EB] pt-5">
              <StackedGrowthChart
                title="Total Cost vs. Net Profit Across Sales Volumes"
                data={chartData}
                baseLabel="Total Cost"
                addedLabel="Net Profit"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Scenario Table */}
      <section className="rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#111827]">
            Volume &amp; Break-Even Scenario Table
          </h2>
          <p className="text-xs text-[#4B5563]">
            Compare revenue, combined costs, and net margin across unit volumes.
          </p>
        </div>

        <SortableTable
          caption="Profit margin and break-even scenario table"
          columns={columns}
          rows={result.volumeScenarios}
          rowKey={(r) => r.units}
          initialVisibleCount={10}
        />
      </section>
    </div>
  );
}
