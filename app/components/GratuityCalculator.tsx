"use client";

import { useState } from "react";
import { calculateGratuity, formatINR, GRATUITY_CAP, type EmployeeType } from "../../lib/gratuity";

const LABEL = { fontSize: "0.85rem", fontWeight: 600, color: "#334155" } as const;
const INPUT = { padding: "10px 12px", borderRadius: 6, border: "1px solid #cbd5e1", width: "100%" } as const;
const HINT = { fontSize: "0.78rem", color: "#64748b", marginTop: 6, lineHeight: 1.4 } as const;
const ROW = { fontSize: "0.95rem", padding: "16px 0", borderBottom: "1px dashed #e2e8f0" } as const;
const ROW_LAST = { fontSize: "0.95rem", padding: "16px 0" } as const;

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function describeMonths(total: number) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y ? plural(y, "year") : "", m ? plural(m, "month") : ""].filter(Boolean).join(" ") || "0 months";
}

const DEFAULTS = { basicDa: "30000", totalPay: "", years: "10", months: "0", type: "regular" as EmployeeType };

export function GratuityCalculator() {
  const [basicDa, setBasicDa] = useState(DEFAULTS.basicDa);
  const [totalPay, setTotalPay] = useState(DEFAULTS.totalPay);
  const [years, setYears] = useState(DEFAULTS.years);
  const [months, setMonths] = useState(DEFAULTS.months);
  const [type, setType] = useState<EmployeeType>(DEFAULTS.type);
  const [deathOrDisablement, setDeathOrDisablement] = useState(false);

  const r = calculateGratuity({
    basicDa: parseFloat(basicDa) || 0,
    totalPay: parseFloat(totalPay) || undefined,
    years: parseInt(years) || 0,
    months: parseInt(months) || 0,
    type,
    deathOrDisablement,
  });

  const status = r.eligible
    ? "Eligible for gratuity"
    : r.serviceMonths === 0
      ? "Enter your years of service"
      : `Not eligible yet: ${describeMonths(r.monthsShort)} more service needed`;

  return (
    <div className="ctc-calc-v4-container">
      <div className="ctc-calc-v4-grid-top">
        {/* Inputs */}
        <div className="ctc-calc-v4-card">
          <div className="card-header-v3" style={{ marginBottom: 24 }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>Your Details</h2>
          </div>

          <div className="ctc-v4-inputs-row">
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="g-basic" style={LABEL}>
                Monthly Basic + DA (₹) <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input id="g-basic" type="number" min="0" className="input-box-v3" style={INPUT}
                value={basicDa} onChange={(e) => setBasicDa(e.target.value)} placeholder="e.g. 30000" />
              <p style={HINT}>Last drawn Basic pay plus Dearness Allowance.</p>
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="g-total" style={LABEL}>Total monthly salary (₹), optional</label>
              <input id="g-total" type="number" min="0" className="input-box-v3" style={INPUT}
                value={totalPay} onChange={(e) => setTotalPay(e.target.value)} placeholder="e.g. 60000" />
              <p style={HINT}>Used for the new 50% wage rule. Leave blank to use Basic + DA only.</p>
            </div>
          </div>

          <div className="ctc-v4-inputs-row" style={{ marginTop: 16 }}>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="g-years" style={LABEL}>Years of service</label>
              <input id="g-years" type="number" min="0" max="60" className="input-box-v3" style={INPUT}
                value={years} onChange={(e) => setYears(e.target.value)} />
            </div>
            <div className="input-group-v3" style={{ flex: 1 }}>
              <label htmlFor="g-months" style={LABEL}>Extra months (0 to 11)</label>
              <input id="g-months" type="number" min="0" max="11" className="input-box-v3" style={INPUT}
                value={months} onChange={(e) => setMonths(e.target.value)} />
            </div>
          </div>

          <div className="input-group-v3" style={{ marginTop: 16 }}>
            <label htmlFor="g-type" style={LABEL}>Employment type</label>
            <select id="g-type" className="input-box-v3" style={{ ...INPUT, background: "#fff" }}
              value={type} onChange={(e) => setType(e.target.value as EmployeeType)}>
              <option value="regular">Regular employee (5 years min.)</option>
              <option value="fixed-term">Fixed-term employee (1 year min.)</option>
            </select>
          </div>

          <label className="pricing-calc-gst-toggle" style={{ marginTop: 20, fontSize: "0.9rem", color: "#1e293b" }}>
            <input type="checkbox" checked={deathOrDisablement} onChange={(e) => setDeathOrDisablement(e.target.checked)} />
            <span className="pricing-calc-gst-switch" aria-hidden="true" style={{ zoom: 0.9 }}></span>
            Exit due to death or disablement (no minimum service)
          </label>
        </div>

        {/* Summary */}
        <div className="ctc-calc-v4-card ctc-v4-summary-card">
          <div className="ctc-v4-summary-left">
            <div className="ctc-v4-summary-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" /></svg>
            </div>
            <div>
              <div style={{ color: "var(--primary)", fontSize: "0.85rem", fontWeight: 600, marginBottom: 4 }}>
                {r.eligible ? "Gratuity payable" : "Gratuity accrued so far"}
              </div>
              <div style={{ color: "var(--primary)", fontSize: "1.8rem", fontWeight: 700 }}>₹{formatINR(r.amount)}</div>
            </div>
          </div>
          <div className="ctc-v4-summary-divider"></div>
          <div className="ctc-v4-summary-right">
            <div style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 500, marginBottom: 2 }}>Status</div>
            <div style={{ color: r.eligible ? "#059669" : "#b45309", fontSize: "1.05rem", fontWeight: 700, marginBottom: 12 }}>{status}</div>
            <div style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 500, marginBottom: 2 }}>Service</div>
            <div style={{ color: "#0f172a", fontSize: "1.05rem", fontWeight: 600 }}>
              {describeMonths(r.serviceMonths)}, counted as {plural(r.yearsCounted, "year")}
            </div>
          </div>
        </div>
      </div>

      <div className="ctc-calc-v4-grid-bottom">
        {/* Calculation */}
        <div className="ctc-calc-v4-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
          <div className="card-header-v3" style={{ padding: "24px 24px 20px" }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>How It Was Calculated</h2>
          </div>
          <div style={{ padding: "0 24px 8px", flex: 1 }}>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Wages used per month</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.wages)}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>50% wage rule</span>
              <strong style={{ color: "#0f172a" }}>{r.ruleApplied ? "Applied (half of total pay)" : "Not applied"}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Years counted</span>
              <strong style={{ color: "#0f172a" }}>{r.yearsCounted}</strong>
            </div>
            <div className="ctc-result-row" style={ROW_LAST}>
              <span style={{ color: "#475569" }}>Formula</span>
              <strong style={{ color: "#0f172a" }}>₹{formatINR(r.wages)} × 15 × {r.yearsCounted} ÷ 26</strong>
            </div>
          </div>
        </div>

        {/* Rules applied */}
        <div className="ctc-calc-v4-card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
          <div className="card-header-v3" style={{ padding: "24px 24px 20px" }}>
            <div className="icon-square-v3 tint-primary-light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" /></svg>
            </div>
            <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", margin: "1em 0" }}>Rules Applied</h2>
          </div>
          <div style={{ padding: "0 24px 8px", flex: 1 }}>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Minimum service</span>
              <strong style={{ color: "#0f172a" }}>{r.minMonths ? describeMonths(r.minMonths) : "None"}</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>Part-year rule</span>
              <strong style={{ color: "#0f172a" }}>Over 6 months = 1 year</strong>
            </div>
            <div className="ctc-result-row" style={ROW}>
              <span style={{ color: "#475569" }}>₹20 lakh ceiling</span>
              <strong style={{ color: "#0f172a" }}>{r.capped ? "Reached, amount capped" : "Not reached"}</strong>
            </div>
            <div className="ctc-result-row" style={ROW_LAST}>
              <span style={{ color: "#475569" }}>Income tax</span>
              <strong style={{ color: "#0f172a" }}>Tax-free up to ₹{formatINR(GRATUITY_CAP)}*</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="ctc-calc-v4-footer">
        <div className="ctc-calc-v4-footer-inner" style={{ background: "#f5f3ff", borderRadius: 12, padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "var(--primary)", fontSize: "1.2rem", fontWeight: 700, margin: 0, marginBottom: 4 }}>
              {r.eligible ? "Estimated Gratuity" : "Gratuity Accrued (not payable yet)"}
            </p>
            <p style={{ color: "var(--primary)", opacity: 0.8, fontSize: "0.85rem", margin: 0 }}>Wages × 15 × years counted ÷ 26</p>
          </div>
          <div style={{ color: "var(--primary)", fontSize: "2.5rem", fontWeight: 700 }}>₹{formatINR(r.amount)}</div>
        </div>
        <p style={{ marginTop: 12, fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5, paddingLeft: 8 }}>
          *For private-sector employees, gratuity is tax-free up to ₹20 lakh across their whole career; government
          employees are fully exempt. This is an estimate under the Code on Social Security, 2020. Your employer&apos;s
          policy may be more generous, and the exact amount depends on your salary records.
        </p>
      </div>
    </div>
  );
}
