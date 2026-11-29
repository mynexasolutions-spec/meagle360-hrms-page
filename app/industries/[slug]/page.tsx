import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteChrome } from "../../components/SiteChrome";
import { FaqAccordion } from "../../components/FaqAccordion";
import { CtaBanner } from "../../components/CtaBanner";
import { IndustryIcon } from "../../components/IndustryIcons";
import { IkImage, ikUrl } from "../../components/IkImage";
import { IndustryChallenges, IndustryCost, IndustryDay } from "../../components/IndustryInteractive";
import { INDUSTRIES, HERO_SIZE, SCENE_SIZE, getIndustry, industryImage, type Industry } from "../../../lib/industries";

const SITE_URL = "https://www.meagle360.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  const url = `/industries/${ind.slug}`;
  return {
    title: { absolute: ind.seoTitle },
    description: ind.description,
    alternates: { canonical: url },
    openGraph: {
      title: ind.seoTitle,
      description: ind.description,
      url,
      type: "website",
      images: [{ url: ikUrl(industryImage(ind.slug, "hero"), 1200), width: 1200, height: 900, alt: ind.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: ind.seoTitle, description: ind.description },
  };
}

function MockCard({ ind, floating }: { ind: Industry; floating: boolean }) {
  return (
    <div className={`ind-mock${floating ? " ind-mock-float" : ""}`} aria-hidden="true">
      <div className="ind-mock-head">
        <span className="ind-mock-icon">
          <IndustryIcon name={ind.icon} size={18} />
        </span>
        {ind.mock.title}
        <span className="ind-mock-live">Live</span>
      </div>
      {ind.mock.rows.map((r) => (
        <div className="ind-mock-row" key={r.label}>
          <span>{r.label}</span>
          <strong className={`tone-${r.tone ?? "info"}`}>{r.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);
  const url = `${SITE_URL}/industries/${ind.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
        { "@type": "ListItem", position: 3, name: ind.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ind.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <SiteChrome>
      {/* Hero */}
      <section className="feature-banner ind-hero">
        <div className="container ind-hero-grid">
          <div className="ind-hero-copy">
            <nav className="ind-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/industries">Industries</a>
              <span aria-hidden="true">/</span>
              <span>{ind.name}</span>
            </nav>
            <span className="feature-banner-badge ind-badge">
              <IndustryIcon name={ind.icon} size={16} /> {ind.name}
            </span>
            <h1 className="blog-post-title">{ind.h1}</h1>
            <p className="ind-lead">{ind.lead}</p>
            <ul className="ind-chips">
              {ind.chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="ind-ctas">
              <a href="/demo" className="btn btn-white">
                Book a 15-min demo
              </a>
              <a href="#cost" className="btn btn-outline-light">
                See your cost
              </a>
            </div>
          </div>

          <div className="ind-hero-visual">
            <IkImage
              src={industryImage(ind.slug, "hero")}
              alt={ind.heroAlt}
              {...HERO_SIZE}
              priority
              sizes="(max-width: 900px) calc(100vw - 40px), 560px"
              className="ind-hero-img"
            />
            <MockCard ind={ind} floating />
          </div>
        </div>
      </section>

      {/* Problems -> fixes */}
      <section className="ind-section">
        <div className="container">
          <div className="ind-head">
            <span className="ind-eyebrow">Where HR breaks</span>
            <h2>Pick a problem. See the fix.</h2>
          </div>
          <IndustryChallenges items={ind.challenges} />
        </div>
      </section>

      {/* A day with Meagle 360 */}
      <section className="ind-section ind-section-alt">
        <div className="container">
          <div className="ind-head">
            <span className="ind-eyebrow">A day with Meagle 360</span>
            <h2>From first punch to payroll</h2>
          </div>
          <div className="ind-day-wrap">
            <div className="ind-scene">
              <IkImage
                src={industryImage(ind.slug, "scene")}
                alt={ind.sceneAlt}
                {...SCENE_SIZE}
                sizes="(max-width: 900px) calc(100vw - 40px), 580px"
                className="ind-scene-img"
              />
            </div>
            <IndustryDay steps={ind.day} />
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="ind-section">
        <div className="container">
          <div className="ind-head">
            <span className="ind-eyebrow">What you get</span>
            <h2>The modules {ind.name.toLowerCase()} teams use most</h2>
          </div>
          <div className="ind-modules">
            {ind.modules.map((m) => (
              <a key={m.href} href={m.href} className="ind-module">
                <strong>{m.label}</strong>
                <span>{m.line}</span>
                <em aria-hidden="true">→</em>
              </a>
            ))}
          </div>
          <p className="ind-modules-note">
            Plus leave, self-service, expenses, reports and more. <a href="/features">See all features</a>
          </p>
        </div>
      </section>

      {/* Cost */}
      <section className="ind-section ind-section-alt" id="cost">
        <div className="container">
          <div className="ind-head">
            <span className="ind-eyebrow">Pricing</span>
            <h2>What it costs for your team</h2>
          </div>
          <IndustryCost defaultHeadcount={ind.defaultHeadcount} industry={ind.name} />
        </div>
      </section>

      {/* FAQ */}
      <section className="ind-section">
        <div className="container" style={{ maxWidth: 780 }}>
          <div className="ind-head">
            <span className="ind-eyebrow">FAQ</span>
            <h2>Questions from {ind.name.toLowerCase()} teams</h2>
          </div>
          <FaqAccordion items={ind.faqs} />
          <div className="ind-related">
            <span>Read next:</span>
            {ind.related.map((r) => (
              <a key={r.href} href={r.href}>
                {r.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section className="ind-section ind-section-alt">
        <div className="container">
          <div className="ind-head">
            <span className="ind-eyebrow">Other industries</span>
            <h2>Built for teams like yours</h2>
          </div>
          <div className="ind-others">
            {others.map((o) => (
              <a key={o.slug} href={`/industries/${o.slug}`} className="ind-other">
                <span className={`ind-other-icon ic-${o.icon}`}>
                  <IndustryIcon name={o.icon} size={22} />
                </span>
                {o.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SiteChrome>
  );
}
