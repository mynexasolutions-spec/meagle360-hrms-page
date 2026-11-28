import type { Metadata } from "next";
import Image from "next/image";
import { SiteChrome } from "../../components/SiteChrome";
import { FaqAccordion } from "../../components/FaqAccordion";
import { CtcInHandCalculator } from "../../components/CtcInHandCalculator";

const TITLE = "CTC to In-Hand Salary Calculator (Free): Take-Home & Breakup";
const DESCRIPTION =
  "Free CTC to in-hand salary calculator for India (new tax regime). See monthly take-home after PF, tax and PT, plus a CTC to in-hand chart from ₹3L to ₹30L.";
const SITE_URL = "https://www.meagle360.com";

// Approximate in-hand figures with the calculator's defaults (Basic 40% of CTC,
// HRA 50% of Basic, PF 12% of Basic, gratuity 4.81% of Basic, New Regime with
// the ₹75,000 standard deduction and Section 87A rebate, PT ₹200/month).
const MONTHLY_CHART: [string, string][] = [
  ["₹15,000", "₹13,000 – 13,300"],
  ["₹18,000", "₹15,700 – 15,950"],
  ["₹20,000", "₹17,450 – 17,700"],
  ["₹25,000", "₹21,900 – 22,150"],
  ["₹30,000", "₹26,300 – 26,550"],
  ["₹40,000", "₹35,150 – 35,400"],
  ["₹50,000", "₹44,000 – 44,250"],
];

const ANNUAL_CHART: [string, string, string][] = [
  ["₹3,00,000", "₹21,900", "₹2,63,000"],
  ["₹4,00,000", "₹29,300", "₹3,51,500"],
  ["₹5,00,000", "₹36,700", "₹4,40,000"],
  ["₹6,00,000", "₹44,000", "₹5,28,500"],
  ["₹7,00,000", "₹51,400", "₹6,17,000"],
  ["₹8,00,000", "₹58,800", "₹7,05,500"],
  ["₹9,00,000", "₹66,200", "₹7,94,000"],
  ["₹10,00,000", "₹73,500", "₹8,82,500"],
  ["₹12,00,000", "₹88,300", "₹10,59,500"],
  ["₹15,00,000", "₹1,03,600", "₹12,43,000"],
  ["₹20,00,000", "₹1,33,600", "₹16,03,000"],
  ["₹25,00,000", "₹1,61,200", "₹19,35,000"],
  ["₹30,00,000", "₹1,86,600", "₹22,39,000"],
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/tools/ctc-to-in-hand-calculator",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/ctc-to-in-hand-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  keywords: [
    "CTC to in-hand salary calculator",
    "in hand salary calculator",
    "CTC calculator India",
    "take home salary calculator",
    "salary breakup calculator",
  ],
};

const STEPS = [
  { 
    title: "Enter your annual CTC", 
    desc: "The total cost-to-company figure from your offer letter",
    tint: "tint-primary",
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>
  },
  { 
    title: "It splits into components", 
    desc: "Basic, HRA, Special Allowance, employer PF, and gratuity, using standard structuring ratios",
    tint: "tint-emerald",
    icon: <><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></>
  },
  { 
    title: "Deductions are applied", 
    desc: "Employee PF (12% of Basic), Professional Tax, and estimated TDS",
    tint: "tint-rose",
    icon: <><circle cx="12" cy="12" r="10" /><line x1="8" y1="12" x2="16" y2="12" /></>
  },
  { 
    title: "See your in-hand salary", 
    desc: "Both monthly and annual, alongside the full breakup",
    tint: "tint-amber",
    icon: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>
  },
];

const WHY_LOWER = [
  {
    tint: "tint-sky",
    title: "Employer's PF contribution",
    desc: "Goes into your retirement account, not your salary account — it never shows up in your monthly credit.",
    icon: <><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></>,
  },
  {
    tint: "tint-amber",
    title: "Gratuity",
    desc: "Accrues annually but is only paid out when you leave after 5+ years of service.",
    icon: <><path d="M20 6L9 17l-5-5" /></>,
  },
  {
    tint: "tint-violet",
    title: "Insurance & other benefits",
    desc: "Added to CTC as value, never paid out as cash in your monthly salary.",
    icon: <><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" /></>,
  },
];

const USE_CASES = [
  {
    tint: "tint-indigo",
    title: "Job seekers",
    desc: "Compare two job offers on actual take-home pay, not just the headline CTC number, before deciding.",
    icon: <><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></>,
  },
  {
    tint: "tint-emerald",
    title: "HR teams",
    desc: "Explain CTC breakups to candidates instantly during offer discussions, instead of building a spreadsheet each time.",
    icon: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>,
  },
  {
    tint: "tint-rose",
    title: "Founders & small business owners",
    desc: "Understand the real monthly cash outflow of a hire, and reverse-calculate the CTC needed to hit a target in-hand figure.",
    icon: <><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9v.01M9 13v.01M9 17v.01M15 9v.01M15 13v.01M15 17v.01" /></>,
  },
];

const FAQS = [
  {
    q: "Why is my in-hand salary so much lower than my CTC?",
    a: "Because CTC includes components like employer PF contribution, gratuity, and insurance that are never paid out as monthly cash — only your actual gross salary minus deductions reaches your bank account.",
  },
  {
    q: "Is this calculator accurate for every company?",
    a: "It provides a close estimate based on standard salary structuring practices, and it's completely free to use. Exact figures can vary slightly since companies structure CTC components (Basic %, HRA %, allowances) differently.",
  },
  {
    q: "Can HR teams use this to structure an offer?",
    a: "Yes, HR teams can use it to quickly show candidates what a given CTC translates to in monthly take-home, speeding up offer discussions.",
  },
  {
    q: "Does this calculator account for tax regime (old vs new)?",
    a: "It estimates TDS using the New Tax Regime slabs, which is the default regime since FY 2023-24. For an exact comparison against the Old Regime, see our dedicated income tax guide.",
  },
  {
    q: "What is the in-hand salary for ₹15,000 CTC?",
    a: "For a ₹15,000 monthly CTC (₹1,80,000 annual), using this calculator's standard assumptions (40% Basic, 12% PF), the in-hand salary works out to approximately ₹13,000-13,300 per month after employee PF and other standard deductions. Professional Tax may not apply at this income level depending on your state, and no income tax is due.",
  },
  {
    q: "What is the in-hand salary for ₹18,000 CTC?",
    a: "For an ₹18,000 monthly CTC (₹2,16,000 annual), with the same standard structure, the in-hand salary works out to approximately ₹15,700-15,950 per month. Professional Tax applicability varies by state at this income level, and no income tax is due.",
  },
  {
    q: "What is the in-hand salary for ₹20,000 CTC?",
    a: "For a ₹20,000 monthly CTC (₹2,40,000 annual), the in-hand salary works out to approximately ₹17,450-17,700 per month, after employee PF and Professional Tax (where applicable, typically around ₹200/month in states that levy it). No income tax is due.",
  },
  {
    q: "What is the in-hand salary for ₹30,000 CTC?",
    a: "For a ₹30,000 monthly CTC (₹3,60,000 annual), the in-hand salary works out to approximately ₹26,300-26,550 per month, after employee PF and Professional Tax (where applicable). No income tax is due at this level under the New Regime.",
  },
  {
    q: "What is the in-hand salary for ₹14 lakh CTC?",
    a: "For a ₹14,00,000 annual CTC, assuming a standard structure (40% Basic, 12% PF, New Tax Regime), the monthly in-hand salary works out to approximately ₹97,400-97,650 after employer PF, gratuity provisioning, employee PF, income tax, and Professional Tax. Exact take-home depends on your specific salary structure and any additional deductions — enter this CTC above to see your own breakdown.",
  },
  {
    q: "How do I calculate in-hand salary from CTC?",
    a: "Subtract employer contributions (PF, gratuity, insurance) from CTC to get gross salary, then subtract employee-side deductions like employee PF, Professional Tax, and TDS from gross salary to arrive at in-hand salary. Use the calculator above to get this instantly for any CTC amount.",
  },
  {
    q: "How do I calculate CTC from in-hand salary?",
    a: "Working backward from a target in-hand salary to CTC means adding back employee deductions to get gross salary, then adding employer-side contributions (employer PF, gratuity provisioning) to arrive at CTC. This is less precise than the forward calculation since it depends on assumptions about salary structure, and exact figures vary by company.",
  },
  {
    q: "What is the ₹12.75 lakh zero tax figure I keep seeing?",
    a: "Under the New Tax Regime, taxable income up to ₹12 lakh is fully offset by the Section 87A rebate. Adding the ₹75,000 standard deduction, a gross salary of about ₹12.75 lakh pays no income tax. With a 40% Basic structure, that corresponds to a CTC of roughly ₹13.6-13.7 lakh. Just above it, tax applies to the full taxable amount, so in-hand drops from about 88% of CTC to about 83-84%.",
  },
  {
    q: "Does gratuity always count toward CTC?",
    a: "No, it depends on company policy. Some companies include gratuity provisioning in the CTC on the offer letter and others don't, which is one reason the same CTC can mean different in-hand amounts at different companies.",
  },
  {
    q: "How do bonuses or variable pay affect in-hand salary?",
    a: "If a bonus is part of your annual CTC, it is usually paid and taxed in the month it is paid out, not spread evenly. Your in-hand salary in a bonus month will look different from other months even though the annual figures match.",
  },
];

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Meagle 360 CTC to In-Hand Salary Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description: "Free online calculator to convert annual CTC into monthly in-hand salary with a full component breakdown.",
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
    { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools/ctc-to-in-hand-calculator` },
    { "@type": "ListItem", position: 3, name: "CTC to In-Hand Salary Calculator", item: `${SITE_URL}/tools/ctc-to-in-hand-calculator` },
  ],
};

export default function CtcToInHandCalculatorPage() {
  return (
    <SiteChrome>
      <section className="payslip-hero-v3" style={{ background: 'linear-gradient(135deg, #f0f8ff 0%, #e6f9f0 100%)', textAlign: 'center' }}>
        <div className="container payslip-hero-v3-inner">
          <div className="payslip-hero-v3-card">
            <div className="hero-v3-card-content" style={{ flex: 1 }}>
              <h1 className="payslip-hero-v3-title" style={{ marginBottom: '24px' }}>
                CTC to In-Hand Salary Calculator
              </h1>
              <p style={{ color: '#555', fontSize: '1.1rem', marginBottom: '32px', lineHeight: 1.5 }}>
                Convert your CTC to in-hand salary instantly with this free calculator.<br/>Get a full breakdown of your actual monthly take-home.
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <a href="#generator" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                  Calculate Now
                </a>
                <svg viewBox="0 0 100 50" fill="none" style={{ width: '60px', height: '30px', color: 'var(--primary)' }}>
                  <path d="M10 10 Q 50 10, 80 40 M 80 40 L 70 30 M 80 40 L 60 45" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <div className="hero-v3-card-img" style={{ flex: 1 }}>
              <Image
                src="/ctc-to-in-hand.webp"
                alt="CTC to in-hand salary calculator interface"
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 900px) 90vw, 400px"
                style={{ width: '100%', maxWidth: '400px', height: 'auto', display: 'block', margin: '0 auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section payslip-tool-section-v2" id="generator">
        <div className="container">
          <CtcInHandCalculator />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" style={{ textAlign: "center", marginBottom: 48, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>How It Works</span>
            <h2>How This Calculator Works</h2>
          </div>
          <div className="feature-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {STEPS.map((step, i) => (
              <div className="feature-card" key={step.title} style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 24, right: 24, fontSize: '4rem', fontWeight: 800, color: '#f1f5f9', zIndex: 0, lineHeight: 1 }}>{i + 1}</div>
                <div className={`icon-badge ${step.tint}`} style={{ position: 'relative', zIndex: 1, marginBottom: 20 }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{step.icon}</svg>
                </div>
                <h3 style={{ position: 'relative', zIndex: 1, marginBottom: 12 }}>{step.title}</h3>
                <p style={{ position: 'relative', zIndex: 1, flex: 1 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "center", marginBottom: 48, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Real Numbers</span>
            <h2>Why In-Hand Salary Is Always Lower Than CTC</h2>
            <p>Three components inflate CTC without ever touching your monthly bank credit.</p>
          </div>
          <div className="feature-grid feature-grid-3">
            {WHY_LOWER.map((item) => (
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
            This is why a ₹9,00,000 CTC works out to roughly ₹66,000/month in-hand with a standard
            structure, not ₹75,000 (₹9L ÷ 12) as many people initially assume. For a plain-language
            explanation with a worked example, see our{" "}
            <a href="/blog/ctc-vs-in-hand-salary">CTC vs In-Hand Salary guide</a>. Employers setting pay for
            their own team can read how to{" "}
            <a href="/blog/salary-structure-for-small-companies">design a salary structure for a small company</a>.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="section-head" style={{ textAlign: "center", marginBottom: 32, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Quick Reference</span>
            <h2>CTC to In-Hand Salary Chart</h2>
            <p>
              Approximate take-home with the calculator&apos;s default structure (Basic 40% of CTC, PF 12% of
              Basic, gratuity included in CTC, New Tax Regime). Your payslip will differ if your company
              structures salary differently, so enter your own CTC above for an exact breakup.
            </p>
          </div>
          <div className="blog-content">
            <h3>Monthly CTC to monthly in-hand</h3>
            <p>No income tax applies at these levels. The range depends on whether your state charges Professional Tax.</p>
            <div className="blog-table-wrap">
              <table>
                <thead>
                  <tr><th>Monthly CTC</th><th>Approx. monthly in-hand</th></tr>
                </thead>
                <tbody>
                  {MONTHLY_CHART.map(([ctc, inHand]) => (
                    <tr key={ctc}><td>{ctc}</td><td>{inHand}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>Annual CTC to in-hand salary</h3>
            <div className="blog-table-wrap">
              <table>
                <thead>
                  <tr><th>Annual CTC</th><th>Approx. monthly in-hand</th><th>Approx. annual in-hand</th></tr>
                </thead>
                <tbody>
                  {ANNUAL_CHART.map(([ctc, monthly, annual]) => (
                    <tr key={ctc}><td>{ctc}</td><td>{monthly}</td><td>{annual}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              In-hand salary doesn&apos;t rise in a straight line with CTC. The Section 87A rebate keeps
              in-hand at roughly 88% of CTC up to about ₹13.6-13.7 lakh CTC. Just above that, tax applies to
              the full taxable amount and in-hand drops to roughly 83-84%, which is why someone at ₹13.5 lakh
              can take home a higher share of their CTC than someone at ₹14 lakh.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "center", marginBottom: 48, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Who It's For</span>
            <h2>What This Calculator Is Useful For</h2>
          </div>
          <div className="feature-grid feature-grid-3">
            {USE_CASES.map((item) => (
              <div className="feature-card" key={item.title}>
                <div className={`icon-badge ${item.tint}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{item.icon}</svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="section-head" style={{ textAlign: "center", marginBottom: 40, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>The Math</span>
            <h2>Formula Used</h2>
          </div>
          <div style={{ background: '#1e293b', color: '#fff', padding: '32px', borderRadius: '16px', fontFamily: 'monospace', fontSize: '16px', lineHeight: 1.8 }}>
            Step 1: Gross Salary = CTC − Employer PF − Gratuity
            <br />
            Step 2: Taxable Income = Gross Salary − ₹75,000 standard deduction
            <br />
            Step 3: Tax = slab rates on Taxable Income, then the Section 87A rebate (nil tax up to ₹12 lakh)
            <br />
            Step 4: In-Hand Salary = Gross Salary − Employee PF − Tax − Professional Tax
          </div>
          <p style={{ textAlign: "center", color: "var(--text-2)", marginTop: 24 }}>
            Divide the annual in-hand figure by 12 for your monthly take-home. Want to see it as a salary slip?
            Use the free <a href="/tools/payslip-generator">payslip generator</a>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "center", marginBottom: 40, marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <section className="section" style={{ padding: "0 0 96px" }}>
        <div className="container">
          <div className="payslip-cta">
            <h2>Explaining CTC breakups manually to every new hire doesn&apos;t scale</h2>
            <p>Meagle 360 generates instant, automatic CTC-to-in-hand breakdowns for every employee on your team.</p>
            <a href="/demo" className="btn btn-white">Book a free demo</a>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </SiteChrome>
  );
}
