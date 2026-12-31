// Pure client-side financial calculation engines for ClearLedger.
// All math runs deterministically in the browser with zero external calls.

export type CompoundingFrequency = "daily" | "monthly" | "quarterly" | "annually";

export interface CompoundInterestInput {
  initialDeposit: number;
  monthlyContribution: number;
  annualRatePercent: number;
  compounding: CompoundingFrequency;
  years: number;
}

export interface CompoundYearRow {
  year: number;
  startingBalance: number;
  yearlyContributions: number;
  yearlyInterest: number;
  totalContributions: number;
  totalInterest: number;
  endingBalance: number;
}

export interface CompoundInterestResult {
  endingBalance: number;
  totalPrincipal: number;
  totalContributionsOnly: number;
  totalInterest: number;
  effectiveAnnualRate: number;
  schedule: CompoundYearRow[];
}

export function getCompoundingPeriods(freq: CompoundingFrequency): number {
  switch (freq) {
    case "daily":
      return 365;
    case "monthly":
      return 12;
    case "quarterly":
      return 4;
    case "annually":
      return 1;
  }
}

export function calculateCompoundInterest(
  input: CompoundInterestInput
): CompoundInterestResult {
  const initial = Math.max(0, Number.isFinite(input.initialDeposit) ? input.initialDeposit : 0);
  const monthly = Math.max(0, Number.isFinite(input.monthlyContribution) ? input.monthlyContribution : 0);
  const rate = Math.max(0, Number.isFinite(input.annualRatePercent) ? input.annualRatePercent : 0) / 100;
  const years = Math.max(1, Math.min(60, Math.round(Number.isFinite(input.years) ? input.years : 1)));
  const n = getCompoundingPeriods(input.compounding);

  // Convert nominal annual rate compounded n times per year into equivalent monthly growth factor:
  // (1 + r/n)^(n/12) - 1
  const effectiveAnnualRate = n > 0 ? Math.pow(1 + rate / n, n) - 1 : 0;
  const monthlyGrowthFactor = Math.pow(1 + rate / n, n / 12) - 1;

  const schedule: CompoundYearRow[] = [];
  let balance = initial;
  let cumulativeContributions = initial;
  let cumulativeInterest = 0;

  for (let year = 1; year <= years; year++) {
    const startingBalance = balance;
    let yearlyContributions = 0;
    let yearlyInterest = 0;

    for (let m = 1; m <= 12; m++) {
      const interestForMonth = balance * monthlyGrowthFactor;
      balance += interestForMonth + monthly;
      yearlyInterest += interestForMonth;
      yearlyContributions += monthly;
    }

    cumulativeContributions += yearlyContributions;
    cumulativeInterest += yearlyInterest;

    schedule.push({
      year,
      startingBalance,
      yearlyContributions,
      yearlyInterest,
      totalContributions: cumulativeContributions,
      totalInterest: cumulativeInterest,
      endingBalance: balance,
    });
  }

  return {
    endingBalance: balance,
    totalPrincipal: cumulativeContributions,
    totalContributionsOnly: cumulativeContributions - initial,
    totalInterest: cumulativeInterest,
    effectiveAnnualRate: effectiveAnnualRate * 100,
    schedule,
  };
}

// ---------------------------------------------------------------------------
// Loan & Mortgage Amortization Calculator
// ---------------------------------------------------------------------------

export interface LoanInput {
  loanAmount: number;
  aprPercent: number;
  termValue: number;
  termUnit: "years" | "months";
  extraMonthlyPayment: number;
}

export interface AmortizationMonthRow {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  extraPayment: number;
  remainingBalance: number;
  cumulativeInterest: number;
  cumulativePrincipal: number;
}

export interface AmortizationYearRow {
  year: number;
  totalPayment: number;
  principalPaid: number;
  interestPaid: number;
  endingBalance: number;
  cumulativeInterest: number;
}

export interface LoanResult {
  monthlyPayment: number;
  totalMonthlyWithExtra: number;
  totalInterest: number;
  totalCost: number;
  baselineTotalInterest: number;
  interestSaved: number;
  originalMonths: number;
  actualMonths: number;
  monthsSaved: number;
  monthlySchedule: AmortizationMonthRow[];
  yearlySchedule: AmortizationYearRow[];
}

export function calculateLoanAmortization(input: LoanInput): LoanResult {
  const principal = Math.max(0, Number.isFinite(input.loanAmount) ? input.loanAmount : 0);
  const apr = Math.max(0, Number.isFinite(input.aprPercent) ? input.aprPercent : 0) / 100;
  const rawMonths =
    input.termUnit === "years"
      ? Math.round(Math.max(1, input.termValue) * 12)
      : Math.round(Math.max(1, input.termValue));
  const originalMonths = Math.max(1, Math.min(600, rawMonths));
  const extra = Math.max(0, Number.isFinite(input.extraMonthlyPayment) ? input.extraMonthlyPayment : 0);

  const monthlyRate = apr / 12;

  const monthlyPayment =
    principal === 0
      ? 0
      : monthlyRate === 0
        ? principal / originalMonths
        : (principal * (monthlyRate * Math.pow(1 + monthlyRate, originalMonths))) /
          (Math.pow(1 + monthlyRate, originalMonths) - 1);

  const baselineTotalInterest = Math.max(0, monthlyPayment * originalMonths - principal);

  const monthlySchedule: AmortizationMonthRow[] = [];
  const yearlyMap = new Map<number, AmortizationYearRow>();

  let balance = principal;
  let cumulativeInterest = 0;
  let cumulativePrincipal = 0;
  let month = 0;

  while (balance > 0.005 && month < originalMonths * 2 + 120) {
    month += 1;
    const year = Math.ceil(month / 12);
    const interest = balance * monthlyRate;
    const scheduledPrincipal = Math.min(balance, Math.max(0, monthlyPayment - interest));
    const remainingAfterScheduled = Math.max(0, balance - scheduledPrincipal);
    const appliedExtra = Math.min(remainingAfterScheduled, extra);
    const totalPrincipalForMonth = scheduledPrincipal + appliedExtra;
    const actualPayment = interest + totalPrincipalForMonth;

    balance = Math.max(0, balance - totalPrincipalForMonth);
    cumulativeInterest += interest;
    cumulativePrincipal += totalPrincipalForMonth;

    monthlySchedule.push({
      month,
      year,
      payment: actualPayment,
      principal: totalPrincipalForMonth,
      interest,
      extraPayment: appliedExtra,
      remainingBalance: balance,
      cumulativeInterest,
      cumulativePrincipal,
    });

    const existingYear = yearlyMap.get(year);
    if (existingYear) {
      existingYear.totalPayment += actualPayment;
      existingYear.principalPaid += totalPrincipalForMonth;
      existingYear.interestPaid += interest;
      existingYear.endingBalance = balance;
      existingYear.cumulativeInterest = cumulativeInterest;
    } else {
      yearlyMap.set(year, {
        year,
        totalPayment: actualPayment,
        principalPaid: totalPrincipalForMonth,
        interestPaid: interest,
        endingBalance: balance,
        cumulativeInterest,
      });
    }
  }

  const actualMonths = monthlySchedule.length;
  const totalInterest = cumulativeInterest;
  const totalCost = principal + totalInterest;
  const interestSaved = Math.max(0, baselineTotalInterest - totalInterest);
  const monthsSaved = Math.max(0, originalMonths - actualMonths);

  return {
    monthlyPayment,
    totalMonthlyWithExtra: monthlyPayment + extra,
    totalInterest,
    totalCost,
    baselineTotalInterest,
    interestSaved,
    originalMonths,
    actualMonths,
    monthsSaved,
    monthlySchedule,
    yearlySchedule: Array.from(yearlyMap.values()),
  };
}

// ---------------------------------------------------------------------------
// Freelance Hourly Rate & Income Calculator
// ---------------------------------------------------------------------------

export interface FreelanceRateInput {
  targetNetIncome: number;
  annualExpenses: number;
  taxRatePercent: number;
  billableHoursPerWeek: number;
  vacationWeeks: number;
  nonBillableBufferPercent: number;
}

export interface FreelanceRateResult {
  grossAnnualRevenueNeeded: number;
  estimatedAnnualTaxes: number;
  annualExpenses: number;
  targetNetIncome: number;
  workingWeeksPerYear: number;
  billableHoursPerYear: number;
  minimumHourlyRate: number;
  suggestedHourlyRate: number;
  dayRate: number;
  weeklyRate: number;
  monthlyRetainer: number;
  projectRateSmall: number; // 20 hours
  projectRateMedium: number; // 40 hours
  projectRateLarge: number; // 80 hours
}

export function calculateFreelanceRate(
  input: FreelanceRateInput
): FreelanceRateResult {
  const targetNet = Math.max(0, Number.isFinite(input.targetNetIncome) ? input.targetNetIncome : 0);
  const expenses = Math.max(0, Number.isFinite(input.annualExpenses) ? input.annualExpenses : 0);
  const taxRate = Math.min(75, Math.max(0, Number.isFinite(input.taxRatePercent) ? input.taxRatePercent : 0)) / 100;
  const billablePerWeek = Math.max(1, Math.min(80, Number.isFinite(input.billableHoursPerWeek) ? input.billableHoursPerWeek : 25));
  const vacationWeeks = Math.max(0, Math.min(50, Number.isFinite(input.vacationWeeks) ? input.vacationWeeks : 4));
  const buffer = Math.max(0, Math.min(50, Number.isFinite(input.nonBillableBufferPercent) ? input.nonBillableBufferPercent : 10)) / 100;

  // Gross revenue after deducting business expenses is taxed at taxRate:
  // (Gross - Expenses) * (1 - taxRate) = targetNet
  // => Pre-tax profit = targetNet / (1 - taxRate)
  // => Gross revenue = Pre-tax profit + Expenses
  const preTaxProfit = taxRate < 1 ? targetNet / (1 - taxRate) : targetNet;
  const estimatedAnnualTaxes = preTaxProfit - targetNet;
  const grossAnnualRevenueNeeded = preTaxProfit + expenses;

  const workingWeeksPerYear = Math.max(1, 52 - vacationWeeks);
  const billableHoursPerYear = workingWeeksPerYear * billablePerWeek;

  const minimumHourlyRate =
    billableHoursPerYear > 0 ? grossAnnualRevenueNeeded / billableHoursPerYear : 0;
  const suggestedHourlyRate = minimumHourlyRate * (1 + buffer);

  const dayRate = minimumHourlyRate * 8;
  const weeklyRate = minimumHourlyRate * billablePerWeek;
  const monthlyRetainer = grossAnnualRevenueNeeded / 12;

  return {
    grossAnnualRevenueNeeded,
    estimatedAnnualTaxes,
    annualExpenses: expenses,
    targetNetIncome: targetNet,
    workingWeeksPerYear,
    billableHoursPerYear,
    minimumHourlyRate,
    suggestedHourlyRate,
    dayRate,
    weeklyRate,
    monthlyRetainer,
    projectRateSmall: minimumHourlyRate * 20,
    projectRateMedium: minimumHourlyRate * 40,
    projectRateLarge: minimumHourlyRate * 80,
  };
}

// ---------------------------------------------------------------------------
// Profit Margin, Markup & Break-Even Calculator
// ---------------------------------------------------------------------------

export interface ProfitMarginInput {
  costPerUnit: number;
  sellingPricePerUnit: number;
  quantity: number;
  fixedCosts: number;
}

export interface ProfitMarginResult {
  unitProfit: number;
  grossMarginPercent: number;
  markupPercent: number;
  totalRevenue: number;
  totalCogs: number;
  grossProfit: number;
  netProfit: number;
  netMarginPercent: number;
  breakEvenUnits: number | null;
  breakEvenRevenue: number | null;
  volumeScenarios: {
    units: number;
    revenue: number;
    totalCost: number;
    netProfit: number;
    netMarginPercent: number;
  }[];
}

export function calculateProfitMargin(
  input: ProfitMarginInput
): ProfitMarginResult {
  const cost = Math.max(0, Number.isFinite(input.costPerUnit) ? input.costPerUnit : 0);
  const price = Math.max(0, Number.isFinite(input.sellingPricePerUnit) ? input.sellingPricePerUnit : 0);
  const qty = Math.max(1, Math.round(Number.isFinite(input.quantity) ? input.quantity : 1));
  const fixed = Math.max(0, Number.isFinite(input.fixedCosts) ? input.fixedCosts : 0);

  const unitProfit = price - cost;
  const grossMarginPercent = price > 0 ? (unitProfit / price) * 100 : 0;
  const markupPercent = cost > 0 ? (unitProfit / cost) * 100 : price > 0 ? 100 : 0;

  const totalRevenue = price * qty;
  const totalCogs = cost * qty;
  const grossProfit = totalRevenue - totalCogs;
  const netProfit = grossProfit - fixed;
  const netMarginPercent = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  const breakEvenUnits =
    unitProfit > 0 ? Math.ceil(fixed / unitProfit) : null;
  const breakEvenRevenue =
    breakEvenUnits !== null ? breakEvenUnits * price : null;

  const multipliers = [0.25, 0.5, 1, 1.5, 2, 3];
  const unitSet = new Set<number>();
  for (const m of multipliers) {
    unitSet.add(Math.max(1, Math.round(qty * m)));
  }
  if (breakEvenUnits && breakEvenUnits > 0) {
    unitSet.add(breakEvenUnits);
  }
  const sortedUnits = Array.from(unitSet).sort((a, b) => a - b);

  const volumeScenarios = sortedUnits.map((units) => {
    const rev = units * price;
    const totalCost = units * cost + fixed;
    const np = rev - totalCost;
    return {
      units,
      revenue: rev,
      totalCost,
      netProfit: np,
      netMarginPercent: rev > 0 ? (np / rev) * 100 : 0,
    };
  });

  return {
    unitProfit,
    grossMarginPercent,
    markupPercent,
    totalRevenue,
    totalCogs,
    grossProfit,
    netProfit,
    netMarginPercent,
    breakEvenUnits,
    breakEvenRevenue,
    volumeScenarios,
  };
}

// ---------------------------------------------------------------------------
// Debt Snowball vs. Avalanche Payoff Calculator
// ---------------------------------------------------------------------------

export interface DebtItem {
  id: string;
  name: string;
  balance: number;
  apr: number;
  minPayment: number;
}

export interface DebtStrategyMonthPoint {
  month: number;
  remainingBalance: number;
  cumulativeInterest: number;
}

export interface DebtPayoffOrderEntry {
  id: string;
  name: string;
  originalBalance: number;
  apr: number;
  payoffMonth: number;
  totalInterestPaid: number;
}

export interface DebtStrategyResult {
  strategy: "snowball" | "avalanche";
  monthsToPayoff: number;
  totalInterest: number;
  totalPaid: number;
  payoffOrder: DebtPayoffOrderEntry[];
  timeline: DebtStrategyMonthPoint[];
  neverPayoffWarning: boolean;
}

export interface DebtComparisonResult {
  totalStartingDebt: number;
  totalMinimumPayment: number;
  totalMonthlyBudget: number;
  snowball: DebtStrategyResult;
  avalanche: DebtStrategyResult;
  interestSavedByAvalanche: number;
  monthsSavedByAvalanche: number;
  recommendedStrategy: "avalanche" | "snowball" | "tie";
}

function simulateDebtStrategy(
  debts: DebtItem[],
  extraMonthlyBudget: number,
  strategy: "snowball" | "avalanche"
): DebtStrategyResult {
  const MAX_MONTHS = 600; // 50-year cap
  const active = debts
    .filter((d) => d.balance > 0.01)
    .map((d) => ({
      id: d.id,
      name: d.name.trim() || "Untitled Debt",
      originalBalance: Math.max(0, d.balance),
      balance: Math.max(0, d.balance),
      apr: Math.max(0, d.apr),
      minPayment: Math.max(0, d.minPayment),
      payoffMonth: 0,
      totalInterestPaid: 0,
    }));

  const totalStarting = active.reduce((sum, d) => sum + d.balance, 0);
  if (active.length === 0 || totalStarting <= 0) {
    return {
      strategy,
      monthsToPayoff: 0,
      totalInterest: 0,
      totalPaid: 0,
      payoffOrder: [],
      timeline: [{ month: 0, remainingBalance: 0, cumulativeInterest: 0 }],
      neverPayoffWarning: false,
    };
  }

  const totalFixedBudget =
    active.reduce((sum, d) => sum + d.minPayment, 0) +
    Math.max(0, extraMonthlyBudget);

  const timeline: DebtStrategyMonthPoint[] = [
    { month: 0, remainingBalance: totalStarting, cumulativeInterest: 0 },
  ];

  let month = 0;
  let cumulativeInterest = 0;
  let totalPaid = 0;

  while (active.some((d) => d.balance > 0.01) && month < MAX_MONTHS) {
    month += 1;

    // 1. Accrue monthly interest on all open balances
    for (const debt of active) {
      if (debt.balance > 0.01) {
        const interest = debt.balance * (debt.apr / 100 / 12);
        debt.balance += interest;
        debt.totalInterestPaid += interest;
        cumulativeInterest += interest;
      }
    }

    // 2. Pay minimum payments first
    let remainingBudget = totalFixedBudget;
    for (const debt of active) {
      if (debt.balance > 0.01) {
        const payment = Math.min(debt.balance, debt.minPayment, remainingBudget);
        debt.balance = Math.max(0, debt.balance - payment);
        remainingBudget -= payment;
        totalPaid += payment;
        if (debt.balance <= 0.01 && debt.payoffMonth === 0) {
          debt.balance = 0;
          debt.payoffMonth = month;
        }
      }
    }

    // 3. Direct all remaining budget (extra + freed-up minimums) by strategy order
    if (remainingBudget > 0.005) {
      const openDebts = active.filter((d) => d.balance > 0.01);
      openDebts.sort((a, b) => {
        if (strategy === "snowball") {
          if (a.balance !== b.balance) return a.balance - b.balance;
          return b.apr - a.apr;
        } else {
          if (b.apr !== a.apr) return b.apr - a.apr;
          return a.balance - b.balance;
        }
      });

      for (const debt of openDebts) {
        if (remainingBudget <= 0.005) break;
        const extraApplied = Math.min(debt.balance, remainingBudget);
        debt.balance = Math.max(0, debt.balance - extraApplied);
        remainingBudget -= extraApplied;
        totalPaid += extraApplied;
        if (debt.balance <= 0.01 && debt.payoffMonth === 0) {
          debt.balance = 0;
          debt.payoffMonth = month;
        }
      }
    }

    const totalRemaining = active.reduce((sum, d) => sum + d.balance, 0);
    timeline.push({
      month,
      remainingBalance: totalRemaining,
      cumulativeInterest,
    });
  }

  const neverPayoffWarning = active.some((d) => d.balance > 0.01);

  const payoffOrder: DebtPayoffOrderEntry[] = active
    .map((d) => ({
      id: d.id,
      name: d.name,
      originalBalance: d.originalBalance,
      apr: d.apr,
      payoffMonth: d.payoffMonth || month,
      totalInterestPaid: d.totalInterestPaid,
    }))
    .sort((a, b) => a.payoffMonth - b.payoffMonth);

  return {
    strategy,
    monthsToPayoff: month,
    totalInterest: cumulativeInterest,
    totalPaid,
    payoffOrder,
    timeline,
    neverPayoffWarning,
  };
}

export function calculateDebtComparison(
  debts: DebtItem[],
  extraMonthlyBudget: number
): DebtComparisonResult {
  const safeExtra = Math.max(0, Number.isFinite(extraMonthlyBudget) ? extraMonthlyBudget : 0);
  const totalStartingDebt = debts.reduce((sum, d) => sum + Math.max(0, d.balance), 0);
  const totalMinimumPayment = debts.reduce((sum, d) => sum + Math.max(0, d.minPayment), 0);

  const snowball = simulateDebtStrategy(debts, safeExtra, "snowball");
  const avalanche = simulateDebtStrategy(debts, safeExtra, "avalanche");

  const interestSavedByAvalanche = snowball.totalInterest - avalanche.totalInterest;
  const monthsSavedByAvalanche = snowball.monthsToPayoff - avalanche.monthsToPayoff;

  let recommendedStrategy: "avalanche" | "snowball" | "tie" = "tie";
  if (interestSavedByAvalanche > 1) {
    recommendedStrategy = "avalanche";
  } else if (interestSavedByAvalanche < -1) {
    recommendedStrategy = "snowball";
  }

  return {
    totalStartingDebt,
    totalMinimumPayment,
    totalMonthlyBudget: totalMinimumPayment + safeExtra,
    snowball,
    avalanche,
    interestSavedByAvalanche,
    monthsSavedByAvalanche,
    recommendedStrategy,
  };
}

// ---------------------------------------------------------------------------
// Salary to Hourly & Paycheck Breakdown Calculator
// ---------------------------------------------------------------------------

export type PayInputMode = "annual" | "monthly" | "biweekly" | "hourly";

export interface SalaryInput {
  amount: number;
  mode: PayInputMode;
  hoursPerWeek: number;
  weeksPerYear: number;
}

export interface SalaryBreakdownResult {
  annual: number;
  monthly: number;
  semimonthly: number;
  biweekly: number;
  weekly: number;
  daily: number;
  hourly: number;
  totalAnnualHours: number;
  rows: {
    period: string;
    grossPay: number;
    hoursIncluded: number;
    formulaNote: string;
  }[];
}

export function calculateSalaryBreakdown(
  input: SalaryInput
): SalaryBreakdownResult {
  const amount = Math.max(0, Number.isFinite(input.amount) ? input.amount : 0);
  const hoursPerWeek = Math.max(1, Math.min(100, Number.isFinite(input.hoursPerWeek) ? input.hoursPerWeek : 40));
  const weeksPerYear = Math.max(1, Math.min(52, Number.isFinite(input.weeksPerYear) ? input.weeksPerYear : 52));
  const totalAnnualHours = hoursPerWeek * weeksPerYear;

  let annual = 0;
  switch (input.mode) {
    case "annual":
      annual = amount;
      break;
    case "monthly":
      annual = amount * 12;
      break;
    case "biweekly":
      annual = amount * 26;
      break;
    case "hourly":
      annual = amount * totalAnnualHours;
      break;
  }

  const hourly = totalAnnualHours > 0 ? annual / totalAnnualHours : 0;
  const weekly = weeksPerYear > 0 ? annual / weeksPerYear : 0;
  const daily = weekly / 5;
  const biweekly = annual / 26;
  const semimonthly = annual / 24;
  const monthly = annual / 12;

  const rows = [
    {
      period: "Annual",
      grossPay: annual,
      hoursIncluded: totalAnnualHours,
      formulaNote: `${weeksPerYear} weeks × ${hoursPerWeek} hrs`,
    },
    {
      period: "Monthly (12/yr)",
      grossPay: monthly,
      hoursIncluded: totalAnnualHours / 12,
      formulaNote: "Annual ÷ 12",
    },
    {
      period: "Semi-Monthly (24/yr)",
      grossPay: semimonthly,
      hoursIncluded: totalAnnualHours / 24,
      formulaNote: "Annual ÷ 24",
    },
    {
      period: "Biweekly (26/yr)",
      grossPay: biweekly,
      hoursIncluded: totalAnnualHours / 26,
      formulaNote: "Annual ÷ 26",
    },
    {
      period: "Weekly",
      grossPay: weekly,
      hoursIncluded: hoursPerWeek,
      formulaNote: `Annual ÷ ${weeksPerYear}`,
    },
    {
      period: "Daily (5-day week)",
      grossPay: daily,
      hoursIncluded: hoursPerWeek / 5,
      formulaNote: "Weekly ÷ 5",
    },
    {
      period: "Hourly",
      grossPay: hourly,
      hoursIncluded: 1,
      formulaNote: `Annual ÷ ${totalAnnualHours.toLocaleString("en-US")} hrs`,
    },
  ];

  return {
    annual,
    monthly,
    semimonthly,
    biweekly,
    weekly,
    daily,
    hourly,
    totalAnnualHours,
    rows,
  };
}
