"use client";

import { formatCurrency } from "@/lib/format";

export interface StackedGrowthPoint {
  label: string;
  base: number;
  added: number;
  total: number;
}

interface StackedGrowthChartProps {
  title: string;
  data: StackedGrowthPoint[];
  baseLabel: string;
  addedLabel: string;
}

export function StackedGrowthChart({
  title,
  data,
  baseLabel,
  addedLabel,
}: StackedGrowthChartProps) {
  if (data.length === 0) return null;

  // Downsample visually if > 30 bars so bars stay crisp
  const maxBars = 24;
  const step = data.length > maxBars ? Math.ceil(data.length / maxBars) : 1;
  const sampled = data.filter((_, i) => i % step === 0 || i === data.length - 1);

  const maxTotal = Math.max(...sampled.map((d) => d.total), 1);
  const width = 560;
  const height = 220;
  const padLeft = 58;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const barSlot = chartW / sampled.length;
  const barWidth = Math.max(4, Math.min(26, barSlot * 0.68));
  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <figure className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
          {title}
        </figcaption>
        <div className="flex items-center gap-4 text-xs text-[#4B5563]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#111827]" />
            {baseLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#065F46]" />
            {addedLabel}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        className="h-auto w-full overflow-visible"
      >
        {yTicks.map((ratio) => {
          const y = padTop + chartH * (1 - ratio);
          const val = maxTotal * ratio;
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#4B5563] text-[10px] tabular-nums"
              >
                {formatCurrency(val, { compact: true, decimals: 0 })}
              </text>
            </g>
          );
        })}

        {sampled.map((pt, idx) => {
          const x = padLeft + idx * barSlot + (barSlot - barWidth) / 2;
          const totalH = (pt.total / maxTotal) * chartH;
          const baseH = (pt.base / maxTotal) * chartH;
          const addedH = Math.max(0, totalH - baseH);
          const baseY = padTop + chartH - baseH;
          const addedY = baseY - addedH;

          const showLabel =
            sampled.length <= 10 ||
            idx === 0 ||
            idx === sampled.length - 1 ||
            idx % Math.ceil(sampled.length / 6) === 0;

          return (
            <g key={`${pt.label}-${idx}`}>
              <rect
                x={x}
                y={baseY}
                width={barWidth}
                height={Math.max(0, baseH)}
                fill="#111827"
                rx="1"
              >
                <title>
                  {`${pt.label}: ${baseLabel} ${formatCurrency(pt.base, { decimals: 0 })}`}
                </title>
              </rect>
              <rect
                x={x}
                y={addedY}
                width={barWidth}
                height={Math.max(0, addedH)}
                fill="#065F46"
                rx="1"
              >
                <title>
                  {`${pt.label}: ${addedLabel} ${formatCurrency(pt.added, { decimals: 0 })}`}
                </title>
              </rect>
              {showLabel && (
                <text
                  x={x + barWidth / 2}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-[#4B5563] text-[10px] tabular-nums"
                >
                  {pt.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

interface DualCurvePoint {
  xLabel: string;
  primary: number;
  secondary: number;
}

interface DualCurveChartProps {
  title: string;
  data: DualCurvePoint[];
  primaryLabel: string;
  secondaryLabel: string;
}

export function DualCurveChart({
  title,
  data,
  primaryLabel,
  secondaryLabel,
}: DualCurveChartProps) {
  if (data.length < 2) return null;

  const maxPoints = 60;
  const step = data.length > maxPoints ? Math.ceil(data.length / maxPoints) : 1;
  const sampled = data.filter((_, i) => i % step === 0 || i === data.length - 1);

  const maxVal = Math.max(
    ...sampled.map((d) => Math.max(d.primary, d.secondary)),
    1
  );

  const width = 560;
  const height = 210;
  const padLeft = 58;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const getX = (i: number) =>
    padLeft + (i / Math.max(1, sampled.length - 1)) * chartW;
  const getY = (val: number) => padTop + chartH - (val / maxVal) * chartH;

  const primaryPath = sampled
    .map((d, i) => `${i === 0 ? "M" : "L"}${getX(i).toFixed(1)},${getY(d.primary).toFixed(1)}`)
    .join(" ");
  const secondaryPath = sampled
    .map((d, i) => `${i === 0 ? "M" : "L"}${getX(i).toFixed(1)},${getY(d.secondary).toFixed(1)}`)
    .join(" ");

  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const xIndices = [
    0,
    Math.floor((sampled.length - 1) * 0.33),
    Math.floor((sampled.length - 1) * 0.66),
    sampled.length - 1,
  ];
  const uniqueXIndices = Array.from(new Set(xIndices));

  return (
    <figure className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <figcaption className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
          {title}
        </figcaption>
        <div className="flex items-center gap-4 text-xs text-[#4B5563]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#065F46]" />
            {primaryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-[#6B7280]" />
            {secondaryLabel}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        className="h-auto w-full overflow-visible"
      >
        {yTicks.map((ratio) => {
          const y = padTop + chartH * (1 - ratio);
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#4B5563] text-[10px] tabular-nums"
              >
                {formatCurrency(maxVal * ratio, { compact: true, decimals: 0 })}
              </text>
            </g>
          );
        })}

        <path
          d={secondaryPath}
          fill="none"
          stroke="#6B7280"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d={primaryPath}
          fill="none"
          stroke="#065F46"
          strokeWidth="2.5"
        />

        {uniqueXIndices.map((idx) => (
          <text
            key={idx}
            x={getX(idx)}
            y={height - 10}
            textAnchor="middle"
            className="fill-[#4B5563] text-[10px] tabular-nums"
          >
            {sampled[idx].xLabel}
          </text>
        ))}
      </svg>
    </figure>
  );
}

interface HorizontalBreakdownSegment {
  label: string;
  value: number;
  color: string;
}

interface HorizontalBreakdownBarProps {
  title: string;
  segments: HorizontalBreakdownSegment[];
}

export function HorizontalBreakdownBar({
  title,
  segments,
}: HorizontalBreakdownBarProps) {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);

  return (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
        {title}
      </p>
      <div className="flex h-4 w-full overflow-hidden rounded bg-[#E5E7EB]">
        {total > 0 &&
          segments.map((seg) => {
            const pct = (Math.max(0, seg.value) / total) * 100;
            if (pct <= 0) return null;
            return (
              <div
                key={seg.label}
                style={{ width: `${pct}%`, backgroundColor: seg.color }}
                title={`${seg.label}: ${formatCurrency(seg.value)} (${pct.toFixed(1)}%)`}
              />
            );
          })}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#4B5563]">
        {segments.map((seg) => {
          const pct = total > 0 ? (Math.max(0, seg.value) / total) * 100 : 0;
          return (
            <span key={seg.label} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: seg.color }}
              />
              <span>
                {seg.label}:{" "}
                <strong className="tabular-nums font-semibold text-[#111827]">
                  {formatCurrency(seg.value, { decimals: 0 })}
                </strong>{" "}
                <span className="tabular-nums">({pct.toFixed(1)}%)</span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
