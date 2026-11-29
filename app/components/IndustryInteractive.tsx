"use client";

import { useEffect, useRef, useState } from "react";
import { PRICE_PER_USER } from "../../lib/pricing-data";
import type { Industry } from "../../lib/industries";

/* ---------- Challenge switcher: pick a problem, see the fix ---------- */

export function IndustryChallenges({ items }: { items: Industry["challenges"] }) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <div className="ind-ch">
      <div className="ind-ch-tabs" role="tablist" aria-label="Common HR problems">
        {items.map((c, i) => (
          <button
            key={c.label}
            type="button"
            role="tab"
            id={`ind-ch-tab-${i}`}
            aria-selected={i === active}
            aria-controls="ind-ch-panel"
            className={`ind-ch-tab${i === active ? " active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="ind-ch-num">{String(i + 1).padStart(2, "0")}</span>
            {c.label}
          </button>
        ))}
      </div>

      <div className="ind-ch-panel" id="ind-ch-panel" role="tabpanel" aria-labelledby={`ind-ch-tab-${active}`}>
        <div className="ind-ch-cards" key={active}>
          <div className="ind-ch-card ind-ch-before">
            <span className="ind-ch-tag">Today</span>
            <p>{item.pain}</p>
          </div>
          <div className="ind-ch-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </div>
          <div className="ind-ch-card ind-ch-after">
            <span className="ind-ch-tag">With Meagle 360</span>
            <p>{item.fix}</p>
            <a href={item.link.href} className="ind-ch-link">
              See {item.link.label.toLowerCase()} →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- A day with Meagle 360: auto-playing timeline ---------- */

const STEP_MS = 3800;

export function IndustryDay({ steps }: { steps: Industry["day"] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Start auto-play once the timeline scrolls into view (unless reduced motion is on).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, active, steps.length]);

  function pick(i: number) {
    setPlaying(false);
    setActive(i);
  }

  return (
    <div className="ind-day" ref={ref}>
      <ol className="ind-day-steps">
        {steps.map((s, i) => (
          <li key={s.title} className={`ind-day-step${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <button type="button" onClick={() => pick(i)} aria-current={i === active ? "step" : undefined}>
              <span className="ind-day-dot" aria-hidden="true" />
              <span className="ind-day-time">{s.time}</span>
              <span className="ind-day-title">{s.title}</span>
            </button>
            <div className="ind-day-text">
              <p>{s.text}</p>
              {i === active && playing && (
                <span className="ind-day-progress" key={`p-${active}`} style={{ animationDuration: `${STEP_MS}ms` }} />
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Cost slider ---------- */

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

export function IndustryCost({ defaultHeadcount, industry }: { defaultHeadcount: number; industry: string }) {
  const [n, setN] = useState(defaultHeadcount);
  const [gst, setGst] = useState(false);
  const monthly = n * PRICE_PER_USER * (gst ? 1.18 : 1);
  const pct = ((n - 5) / (500 - 5)) * 100;

  return (
    <div className="ind-cost">
      <div className="ind-cost-left">
        <label htmlFor="ind-cost-range" className="ind-cost-label">
          Employees in your {industry.toLowerCase()} business
        </label>
        <div className="ind-cost-count">
          <span>{n}</span> employees
        </div>
        <input
          id="ind-cost-range"
          type="range"
          min={5}
          max={500}
          step={5}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="ind-cost-range"
          style={{ ["--pct" as string]: `${pct}%` }}
          aria-valuetext={`${n} employees`}
        />
        <div className="ind-cost-scale" aria-hidden="true">
          <span>5</span>
          <span>500</span>
        </div>
        <label className="pricing-calc-gst-toggle" style={{ marginTop: 18 }}>
          <input type="checkbox" checked={gst} onChange={(e) => setGst(e.target.checked)} />
          <span className="pricing-calc-gst-switch" aria-hidden="true"></span>
          Include 18% GST
        </label>
      </div>

      <div className="ind-cost-right" aria-live="polite">
        <div className="ind-cost-big">
          ₹{fmt(monthly)}
          <small>/month</small>
        </div>
        <div className="ind-cost-sub">
          ₹{fmt(monthly * 12)} a year · ₹{PRICE_PER_USER} per user, {gst ? "GST included" : "before GST"}
        </div>
        <ul className="ind-cost-list">
          <li>Every module included</li>
          <li>No setup fee</li>
          <li>No minimum users</li>
        </ul>
        <a href="/demo" className="btn btn-primary ind-cost-cta">
          Book a demo for {n} employees
        </a>
      </div>
    </div>
  );
}
