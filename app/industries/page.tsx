import type { Metadata } from "next";
import { SiteChrome } from "../components/SiteChrome";
import { CtaBanner } from "../components/CtaBanner";
import { IndustryIcon } from "../components/IndustryIcons";
import { IkImage } from "../components/IkImage";
import { HERO_SIZE, INDUSTRIES, industryImage } from "../../lib/industries";

const SITE_URL = "https://www.meagle360.com";
const TITLE = "HRMS by Industry: Manufacturing, Healthcare, Retail & More";
const DESCRIPTION =
  "HR software for Indian manufacturing, hospitals, retail, IT, logistics and hospitality teams: shifts, attendance and payroll set up the way your industry works.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/industries" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/industries", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function IndustriesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: INDUSTRIES.map((ind, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: ind.h1,
        url: `${SITE_URL}/industries/${ind.slug}`,
      })),
    },
  ];

  return (
    <SiteChrome>
      <section className="feature-banner ab-hero">
        <div className="container ab-hero-inner">
          <span className="feature-banner-badge">Industries</span>
          <h1 className="blog-post-title">HR software that fits how your industry works</h1>
          <p>Shifts, sites, field staff or hybrid teams: pick your industry and see Meagle 360 set up for it.</p>
        </div>
      </section>

      <section className="ind-section">
        <div className="container">
          <div className="ind-grid">
            {INDUSTRIES.map((ind, i) => {
              return (
                <a key={ind.slug} href={`/industries/${ind.slug}`} className="ind-card">
                  <div className={`ind-card-media ic-${ind.icon}`}>
                    <IkImage
                      src={industryImage(ind.slug, "hero")}
                      alt={ind.heroAlt}
                      {...HERO_SIZE}
                      priority={i < 3}
                      sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 50vw, 380px"
                    />
                    <span className="ind-card-chip">
                      <IndustryIcon name={ind.icon} size={16} /> {ind.name}
                    </span>
                  </div>
                  <div className="ind-card-body">
                    <h2>{ind.h1}</h2>
                    <p>{ind.cardLine}</p>
                    <span className="ind-card-go">
                      Explore <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
          <p className="ind-modules-note" style={{ marginTop: 36 }}>
            Don&apos;t see your industry? Meagle 360 works for any Indian business with shifts, sites or payroll.{" "}
            <a href="/demo">Tell us about your team</a>
          </p>
        </div>
      </section>

      <CtaBanner />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SiteChrome>
  );
}
