import React from "react";
import { PageTop } from "../components/PageTop";
import { CtaBand } from "../components/CtaBand";
import { delay, RollText, SectionLabel, Star } from "../components/Primitives";
import { Link } from "../components/Router";

const CONFIG = {
  aeo: {
    eyebrow: "AEO · ANSWER ENGINE OPTIMIZATION · DIRECT ANSWERS",
    titleTop: "Be the direct answer",
    titleEm: "customers trust first.",
    description:
      "Answer Engine Optimization (AEO) structures your expertise so Google Featured Snippets, voice assistants, and AI answer engines quote your brand clearly.",
    section1Label: "What AEO Solves",
    section1Title: "Built for zero-click",
    section1Em: "answer discovery.",
    section1Body:
      "Modern buyers ask full questions instead of typing two-word keywords. We turn your product, service, and local knowledge into structured, direct-answer content that search and voice engines surface immediately.",
    highlights: [
      {
        n: "01",
        title: "Question-First Architecture",
        desc: "Map real customer questions across awareness, comparison, and buying intent so your pages answer them cleanly in the first two sentences.",
      },
      {
        n: "02",
        title: "Schema & Structured Data",
        desc: "Implement FAQ, Organization, Service, and Breadcrumb JSON-LD so crawlers parse your business facts without guesswork.",
      },
      {
        n: "03",
        title: "Snippet & Voice Readiness",
        desc: "Format headings, concise definitions, and scannable lists to win position-zero featured snippets and voice search readouts.",
      },
    ],
    section2Label: "AEO Deliverables",
    section2Title: "How we structure your site",
    section2Em: "to win answers.",
    deliverables: [
      "Customer question & search intent mapping",
      "Direct-answer page & FAQ copywriting",
      "JSON-LD Schema markup (FAQ, Service, LocalBusiness)",
      "Clean semantic HTML heading hierarchy",
      "Internal topic cluster linking",
      "Performance tracking across snippet & AI queries",
    ],
    crossLinkTo: "/geo",
    crossLinkLabel: "Explore Generative Engine Optimization (GEO) →",
  },
  geo: {
    eyebrow: "GEO · GENERATIVE ENGINE OPTIMIZATION · AI CITATIONS",
    titleTop: "Get recommended inside",
    titleEm: "AI search engines.",
    description:
      "Generative Engine Optimization (GEO) positions your brand to be cited, summarized, and recommended across ChatGPT, Perplexity, Gemini, and Google AI Overviews.",
    section1Label: "What GEO Solves",
    section1Title: "Visibility where AI",
    section1Em: "shapes buying decisions.",
    section1Body:
      "When prospects ask ChatGPT, Perplexity, or Google AI Overviews for the best agency or product in your category, models synthesize trusted sources. We strengthen your brand's entity clarity, authority signals, and machine-readable pages.",
    highlights: [
      {
        n: "01",
        title: "Entity & Brand Authority",
        desc: "Align your brand name, founder, location, services, and proof points consistently across your site, schema, and public citations.",
      },
      {
        n: "02",
        title: "AI-Readable Content & llms.txt",
        desc: "Publish clear, factual service pages alongside llms.txt and structured sitemaps so generative crawlers index your capabilities accurately.",
      },
      {
        n: "03",
        title: "Citation-Worthy Proof",
        desc: "Structure original insights, case studies, comparisons, and clear deliverables that large language models confidently cite.",
      },
    ],
    section2Label: "GEO Deliverables",
    section2Title: "How we build",
    section2Em: "AI search authority.",
    deliverables: [
      "AI visibility & brand citation audit",
      "Entity & Knowledge Graph schema alignment",
      "llms.txt & AI-crawler indexing setup",
      "Comparison, case-study & category authority pages",
      "Off-site mention & trust signal strategy",
      "Ongoing monitoring across AI answer platforms",
    ],
    crossLinkTo: "/aeo",
    crossLinkLabel: "Explore Answer Engine Optimization (AEO) →",
  },
};

export function SearchDisciplinePage({ mode = "aeo" }) {
  const data = CONFIG[mode] || CONFIG.aeo;

  return (
    <div style={{ background: "var(--bg-deep)" }}>
      <PageTop
        eyebrow={data.eyebrow}
        title={
          <>
            {data.titleTop}
            <br />
            <span className="serif-em" style={{ color: "#ddd6fe" }}>
              {data.titleEm}
            </span>
          </>
        }
        description={data.description}
      />

      {/* Section 01: Overview & Highlights (Light Section) */}
      <section
        data-theme="light"
        style={{
          padding: "clamp(72px, 9vw, 120px) 0",
          background: "radial-gradient(ellipse at 85% 0%, rgba(181, 0, 255, 0.05), transparent 45%), #f3eee6",
          color: "#161515",
        }}
      >
        <div className="container-custom">
          <SectionLabel index="01" theme="light">
            {data.section1Label}
          </SectionLabel>

          <div
            className="search-disc-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1.15fr 0.85fr",
              gap: "28px",
              alignItems: "flex-end",
              marginTop: "20px",
              marginBottom: "48px",
            }}
          >
            <RollText
              as="h2"
              className="font-display"
              emClassName="serif-em text-brand"
              style={{
                fontSize: "clamp(2.2rem, 4.5vw, 4.5rem)",
                color: "#161515",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
              parts={[data.section1Title, { em: data.section1Em }]}
            />
            <p
              data-reveal
              style={{
                fontSize: "1.02rem",
                lineHeight: 1.72,
                color: "rgba(22, 21, 21, 0.74)",
                margin: 0,
              }}
            >
              {data.section1Body}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "22px",
            }}
          >
            {data.highlights.map((item, i) => (
              <div
                key={item.n}
                data-reveal
                style={{
                  ...delay(i * 90),
                  padding: "30px 26px",
                  borderRadius: "1.6rem",
                  background: "#ffffff",
                  border: "1px solid rgba(22, 21, 21, 0.08)",
                  boxShadow: "0 14px 36px -12px rgba(22, 21, 21, 0.07)",
                }}
              >
                <span
                  className="label-mono font-mono"
                  style={{
                    color: "#b500ff",
                    background: "rgba(181, 0, 255, 0.08)",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                  }}
                >
                  {item.n}
                </span>
                <h3 className="font-display" style={{ fontSize: "1.35rem", color: "#161515", marginTop: "16px" }}>
                  {item.title}
                </h3>
                <p style={{ marginTop: "10px", fontSize: "0.95rem", lineHeight: 1.65, color: "rgba(22, 21, 21, 0.72)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: Deliverables & Cross-Link (Dark Section) */}
      <section
        style={{
          padding: "clamp(72px, 9vw, 120px) 0",
          background: "var(--bg-surface)",
          borderTop: "1px solid rgba(139, 92, 246, 0.12)",
        }}
      >
        <div className="container-custom">
          <SectionLabel index="02">{data.section2Label}</SectionLabel>
          <RollText
            as="h2"
            className="font-display"
            emClassName="serif-em"
            style={{
              marginTop: "20px",
              fontSize: "clamp(2.1rem, 4.2vw, 4.2rem)",
              color: "#ffffff",
              lineHeight: 1.06,
            }}
            parts={[data.section2Title, { em: data.section2Em }]}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "18px",
              marginTop: "40px",
            }}
          >
            {data.deliverables.map((item, idx) => (
              <div
                key={item}
                data-reveal
                className="spotlight"
                style={{
                  ...delay(idx * 70),
                  padding: "22px 20px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                }}
              >
                <Star style={{ width: "16px", height: "16px", color: "var(--acid-lime)", flexShrink: 0, marginTop: "3px" }} />
                <p style={{ fontSize: "0.96rem", lineHeight: 1.6, color: "rgba(248, 246, 252, 0.85)", margin: 0 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div
            data-reveal
            style={{
              marginTop: "42px",
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "28px",
              borderTop: "1px solid rgba(168, 85, 247, 0.16)",
            }}
          >
            <Link to="/services/seo-aeo-geo" className="btn-primary" data-magnetic>
              View Full SEO, AEO & GEO Scope
            </Link>
            <Link
              to={data.crossLinkTo}
              style={{
                color: "#d8b4fe",
                textDecoration: "none",
                fontSize: "0.98rem",
                fontWeight: 600,
              }}
            >
              {data.crossLinkLabel}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand compact theme="light" />

      <style>{`
        @media (max-width: 900px) {
          .search-disc-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
