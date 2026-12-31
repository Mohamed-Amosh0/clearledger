"use client";

import { useId } from "react";

interface SliderNumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  helperText?: string;
}

export function SliderNumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  helperText,
}: SliderNumberInputProps) {
  const inputId = useId();
  const sliderId = useId();

  const handleNumberChange = (raw: string) => {
    if (raw === "") {
      onChange(0);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onChange(parsed);
    }
  };

  const clampedForSlider = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={inputId}
          className="text-sm font-semibold text-[#111827]"
        >
          {label}
        </label>
        <div className="relative flex items-center">
          {prefix && (
            <span className="pointer-events-none absolute left-2.5 text-sm font-medium text-[#4B5563]">
              {prefix}
            </span>
          )}
          <input
            id={inputId}
            type="number"
            inputMode="decimal"
            min={min}
            step={step}
            value={Number.isFinite(value) ? value : 0}
            onChange={(e) => handleNumberChange(e.target.value)}
            className={`tabular-nums w-32 rounded border border-[#D1D5DB] bg-[#FFFFFF] py-1.5 text-right text-sm font-semibold text-[#111827] focus:border-[#065F46] focus:outline-none focus:ring-1 focus:ring-[#065F46] ${
              prefix ? "pl-6" : "pl-2.5"
            } ${suffix ? "pr-8" : "pr-2.5"}`}
          />
          {suffix && (
            <span className="pointer-events-none absolute right-2.5 text-xs font-medium text-[#4B5563]">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        id={sliderId}
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={clampedForSlider}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ledger-range"
      />

      {helperText && (
        <p className="text-xs text-[#4B5563]">{helperText}</p>
      )}
    </div>
  );
}
