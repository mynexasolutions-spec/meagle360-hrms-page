import type { Metadata } from "next";
import { SiteChrome } from "../../components/SiteChrome";
import { FaqAccordion } from "../../components/FaqAccordion";
import { GratuityCalculator } from "../../components/GratuityCalculator";
import { calculateGratuity, formatINR } from "../../../lib/gratuity";

const TITLE = "Gratuity Calculator 2026: New Labour Code Formula & Rules";
const DESCRIPTION =
  "Free gratuity calculator for India under the new labour codes: the 15/26 formula, 1-year rule for fixed-term staff, the 50% wage rule and the ₹20 lakh cap.";
const SITE_URL = "https://www.meagle360.com";
const PATH = "/tools/gratuity-calculator";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  keywords: [
    "gratuity calculator",
    "gratuity calculation formula",
    "gratuity calculator new labour code",
    "gratuity for fixed term employees",
    "how to calculate gratuity",
  ],
};

// Ready reckoner: regular employees, wages = Basic + DA, whole years.
const CHART_WAGES = [15000, 25000, 30000, 50000, 75000, 100000];
const CHART_YEARS = [5, 10, 15, 20, 30];
const gratuityFor = (wages: number, years: number) =>
  calculateGratuity({ basicDa: wages, years, months: 0, type: "regular" }).amount;

const EXAMPLE_OLD = gratuityFor(30000, 10);
const EXAMPLE_NEW = calculateGratuity({ basicDa: 30000, totalPay: 100000, years: 10, months: 0, type: "regular" }).amount;

const ELIGIBILITY: [string, string, string][] = [
  ["Regular (permanent) employee", "5 years of continuous service", "Resignation, retirement, superannuation or termination"],
  ["Fixed-term employee", "1 year of service", "On completion or end of the contract, paid pro rata"],
  ["Death or disablement", "No minimum", "Paid to the employee, or to the nominee or legal heir"],
];

const CHANGES = [
  {
    tint: "tint-indigo",
    title: "Fixed-term staff after 1 year",
    desc: "Fixed-term employees now qualify after one year of service instead of five, paid pro rata.",
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  },
  {
    tint: "tint-emerald",
    title: "The 50% wage rule",
    desc: "If allowances are over half of total pay, the excess counts as wages, so gratuity goes up.",
    icon: <><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></>,
  },
  {
    tint: "tint-amber",
    title: "Payment within 30 days",
    desc: "Gratuity is due within 30 days of becoming payable, with interest if it is paid late.",
    icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  },
];

const FAQS = [
  {
    q: "How is gratuity calculated in India?",
    a: "Gratuity = last drawn monthly wages × 15 × years of service ÷ 26. Wages means Basic pay plus Dearness Allowance, and 26 is the number of working days in a month. A final part-year of more than six months counts as a full year.",
  },
  {
    q: "What are the new gratuity rules under the labour codes?",
    a: "The Code on Social Security, 2020, in force from 21 November 2025, replaced the Payment of Gratuity Act. Fixed-term employees now qualify after 1 year instead of 5, and the 50% wage rule means allowances above half of total pay are added back to wages, which raises gratuity for anyone with a low Basic.",
  },
  {
    q: "Do fixed-term employees get gratuity?",
    a: "Yes. A fixed-term employee who completes one year of service is entitled to gratuity in proportion to the period worked. The five-year condition does not apply when a fixed-term contract ends.",
  },
  {
    q: "Am I eligible for gratuity after 4 years and some months?",
    a: "Regular employees need 5 years of continuous service. Some High Court rulings have treated 4 years and 240 days as 5 years, but this depends on the facts of each case, so check with your employer or a labour law advisor. The 5-year condition does not apply on death or disablement.",
  },
  {
    q: "What is the maximum gratuity amount?",
    a: "The ceiling notified by the Central Government is currently ₹20 lakh. An employer can choose to pay more under its own policy, but the statutory amount stops at the ceiling.",
  },
  {
    q: "Is gratuity taxable?",
    a: "For private-sector employees, gratuity is tax-free up to ₹20 lakh across their whole career, and any amount above that is taxed at slab rates. Government employees are fully exempt. The income-tax exemption is still worked out on Basic + DA, so if the 50% wage rule raises your gratuity, part of it may become taxable.",
  },
  {
    q: "Does the 50% wage rule increase gratuity?",
    a: `Yes, if your allowances are more than half of your total pay. For example, with Basic of ₹30,000, total pay of ₹1,00,000 and 10 years of service, gratuity on Basic alone is about ₹${formatINR(EXAMPLE_OLD)}. Under the 50% rule, wages become ₹50,000 and gratuity rises to about ₹${formatINR(EXAMPLE_NEW)}.`,
  },
  {
    q: "Which companies must pay gratuity?",
    a: "Gratuity applies to establishments with 10 or more employees. Once it applies, it keeps applying even if headcount later falls below 10.",
  },
  {
    q: "When must the employer pay gratuity?",
    a: "Within 30 days of the date it becomes payable, usually the employee's exit. If payment is late, the employer owes simple interest from the due date. Other final dues fall under the Code on Wages and are due within two working days of exit.",
  },
  {
    q: "Can an employer refuse to pay gratuity?",
    a: "Only in limited cases: gratuity can be forfeited, fully or partly, if the employee was terminated for wilful damage to the employer's property, riotous or violent conduct, or an offence involving moral turpitude.",
  },
];

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Meagle 360 Gratuity Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  description: "Free online gratuity calculator for India under the Code on Social Security, 2020.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}${PATH}` },
    { "@type": "ListItem", position: 3, name: "Gratuity Calculator", item: `${SITE_URL}${PATH}` },
  ],
};

const HEAD_STYLE = { textAlign: "center", marginBottom: 40, marginLeft: "auto", marginRight: "auto" } as const;

export default function GratuityCalculatorPage() {
  return (
    <SiteChrome>
      <section className="payslip-hero-v3" style={{ background: "linear-gradient(135deg, #f0f8ff 0%, #e6f9f0 100%)", textAlign: "center" }}>
        <div className="container payslip-hero-v3-inner">
          <div className="payslip-hero-v3-card">
            <div className="hero-v3-card-content" style={{ flex: 1 }}>
              <h1 className="payslip-hero-v3-title" style={{ marginBottom: "24px" }}>
                Gratuity Calculator (2026)
              </h1>
              <p style={{ color: "#555", fontSize: "1.1rem", marginBottom: "32px", lineHeight: 1.5 }}>
                Work out gratuity under the new labour codes in seconds, for regular and fixed-term employees,
                with the 50% wage rule and the ₹20 lakh ceiling built in.
              </p>
              <a href="#calculator" className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "1rem" }}>
                Calculate Now
              </a>
            </div>
            <div className="hero-v3-card-img gratuity-hero-side" style={{ flex: 1, justifyContent: "center" }}>
              <div className="gratuity-formula-card">
                <span>The formula</span>
                <strong>Gratuity = Wages × 15 × Years ÷ 26</strong>
                <ul>
                  <li>Wages = Basic + DA (or half of total pay, if higher)</li>
                  <li>More than 6 months = a full year</li>
                  <li>Capped at ₹20 lakh</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section payslip-tool-section-v2" id="calculator">
        <div className="container">
          <GratuityCalculator />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>Gratuity Formula with an Example</h2>
          </div>
          <div style={{ background: "#1e293b", color: "#fff", padding: "32px", borderRadius: "16px", fontFamily: "monospace", fontSize: "16px", lineHeight: 1.8 }}>
            Gratuity = Last drawn monthly wages × 15 × Years of service ÷ 26
            <br />
            <br />
            Example: Basic + DA ₹30,000, 7 years 8 months of service
            <br />
            Years counted = 8 (8 months is more than 6, so it rounds up)
            <br />
            Gratuity = 30,000 × 15 × 8 ÷ 26 = ₹{formatINR(gratuityFor(30000, 8))}
          </div>
          <div className="blog-content" style={{ marginTop: 32 }}>
            <p>
              The 15 stands for 15 days of wages per year of service, and 26 is the number of working days in a
              month. If your Basic + DA is less than half of your total monthly pay, the new labour codes count half of
              total pay as wages instead. Enter your total salary in the calculator to check.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Eligibility</span>
            <h2>Who Is Eligible for Gratuity?</h2>
            <p>Gratuity applies to establishments with 10 or more employees. The minimum service depends on the type of employment.</p>
          </div>
          <div className="blog-content">
            <div className="blog-table-wrap">
              <table>
                <thead>
                  <tr><th>Employee</th><th>Minimum service</th><th>When it is paid</th></tr>
                </thead>
                <tbody>
                  {ELIGIBILITY.map(([who, min, when]) => (
                    <tr key={who}><td data-label="Employee">{who}</td><td data-label="Minimum service">{min}</td><td data-label="When it is paid">{when}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>New Labour Codes</span>
            <h2>What the New Labour Codes Changed</h2>
            <p>The Code on Social Security, 2020 replaced the Payment of Gratuity Act from 21 November 2025.</p>
          </div>
          <div className="feature-grid feature-grid-3">
            {CHANGES.map((item) => (
              <div className="feature-card" key={item.title}>
                <div className={`icon-badge ${item.tint}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{item.icon}</svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "var(--text-2)", fontSize: 16, maxWidth: 760, margin: "40px auto 0" }}>
            For everything else that changed, read our{" "}
            <a href="/blog/labour-codes-2026-compliance-guide">labour codes compliance guide</a> and the{" "}
            <a href="/blog/labour-codes-hr-checklist-small-business">labour codes checklist for small businesses</a>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Quick Reference</span>
            <h2>Gratuity Chart by Salary and Years of Service</h2>
            <p>Gratuity for a regular employee, using monthly Basic + DA as wages. Amounts are capped at ₹20 lakh.</p>
          </div>
          <div className="blog-content">
            <div className="blog-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Basic + DA / month</th>
                    {CHART_YEARS.map((y) => <th key={y}>{y} years</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CHART_WAGES.map((w) => (
                    <tr key={w}>
                      <td data-label="Basic + DA / month">₹{formatINR(w)}</td>
                      {CHART_YEARS.map((y) => (
                        <td key={y} data-label={`${y} years`}>₹{formatINR(gratuityFor(w, y))}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Leaving a job? Gratuity is one part of your final dues. See how the rest is worked out in our guide to{" "}
              <a href="/blog/full-and-final-settlement-india">full and final settlement</a>, or check your monthly
              take-home with the <a href="/tools/ctc-to-in-hand-calculator">CTC to in-hand salary calculator</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" style={HEAD_STYLE}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>FAQ</span>
            <h2>Gratuity Questions, Answered</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="section" style={{ padding: "64px 0 96px" }}>
        <div className="container">
          <div className="payslip-cta">
            <h2>Keep every employee&apos;s joining date, salary and exit in one place</h2>
            <p>
              Meagle 360 holds employee records, salary structures and exits together, so HR has the numbers ready
              when gratuity and final settlement come due.
            </p>
            <a href="/demo" className="btn btn-white">Book a free demo</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </SiteChrome>
  );
}
