// Gratuity under the Code on Social Security, 2020 (in force from 21 Nov 2025).
// Used by the gratuity calculator tool and the chart on its page, so both
// always agree.
//
// - Formula: 15 days' wages per year of service, with a 26-day month:
//   gratuity = wages × 15 × years ÷ 26
// - A final part-year of more than six months counts as a full year.
// - Wages = Basic + DA (+ retaining allowance). Under the 50% rule, if the
//   excluded allowances are more than half of total pay, the excess is added
//   back, which works out to wages = max(Basic + DA, half of total pay).
// - Minimum service: 5 years for regular employees, 1 year for fixed-term
//   employees; no minimum on death or disablement.
// - Ceiling: ₹20 lakh (the amount currently notified).

export const GRATUITY_CAP = 2000000;

export type EmployeeType = "regular" | "fixed-term";

export type GratuityInput = {
  basicDa: number; // monthly Basic + DA
  totalPay?: number; // optional monthly total pay, for the 50% wage rule
  years: number;
  months: number;
  type: EmployeeType;
  deathOrDisablement?: boolean;
};

export function gratuityWages(basicDa: number, totalPay?: number) {
  const half = totalPay && totalPay > 0 ? totalPay / 2 : 0;
  return half > basicDa ? { wages: half, ruleApplied: true } : { wages: basicDa, ruleApplied: false };
}

export function yearsCounted(years: number, months: number) {
  return years + (months > 6 ? 1 : 0);
}

export function calculateGratuity(input: GratuityInput) {
  const basicDa = Math.max(input.basicDa || 0, 0);
  const years = Math.max(Math.floor(input.years || 0), 0);
  const months = Math.min(Math.max(Math.floor(input.months || 0), 0), 11);
  const { wages, ruleApplied } = gratuityWages(basicDa, input.totalPay);

  const serviceMonths = years * 12 + months;
  const minMonths = input.deathOrDisablement ? 0 : input.type === "fixed-term" ? 12 : 60;
  const counted = yearsCounted(years, months);
  const raw = (wages * 15 * counted) / 26;
  const amount = Math.min(raw, GRATUITY_CAP);

  return {
    wages,
    ruleApplied,
    serviceMonths,
    minMonths,
    yearsCounted: counted,
    amount,
    capped: raw > GRATUITY_CAP,
    eligible: serviceMonths > 0 && serviceMonths >= minMonths,
    monthsShort: Math.max(minMonths - serviceMonths, 0),
  };
}

export function formatINR(n: number): string {
  return Math.round(n).toLocaleString("en-IN");
}
