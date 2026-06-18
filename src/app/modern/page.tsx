import Link from "next/link";
import { ArrowRight, Boxes, CircleDot, ExternalLink, Gauge } from "lucide-react";
import { FeatureList, WorkGrid } from "@/components/feature-list";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { modernFeatures, modernWork } from "@/data/site";

const metrics = [
  { label: "Modules", value: "12" },
  { label: "States", value: "36" },
  { label: "Layouts", value: "04" },
];

export default function ModernPage() {
  return (
    <main className="modern-page">
      <SiteHeader tone="dark" />

      <section className="modern-hero">
        <div className="modern-hero__copy">
          <p className="eyebrow">Sales-ready startup page</p>
          <h1>Make the offer clear before visitors run out of patience.</h1>
          <p>
            This page models the first page many founders actually need: strong positioning, sharp
            hierarchy, clear calls to action, and a content grid that can hold products, services, or proof.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary button--gold" href="#work">
              Explore starter
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button--ghost" href="/">
              Back to overview
            </Link>
          </div>
        </div>
        <div className="modern-panel" aria-label="Interface preview">
          <div className="modern-panel__top">
            <span />
            <span />
            <span />
          </div>
          <div className="modern-panel__grid">
            <div className="modern-panel__tile modern-panel__tile--wide">
              <Gauge size={22} aria-hidden="true" />
              <strong>Signal Flow</strong>
              <p>Comparison-ready content modules</p>
            </div>
            <div className="modern-panel__tile">
              <CircleDot size={20} aria-hidden="true" />
              <strong>Live State</strong>
            </div>
            <div className="modern-panel__tile">
              <Boxes size={20} aria-hidden="true" />
              <strong>System Kit</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="metric-row">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--dark">
        <div className="section-heading">
          <p className="eyebrow">Interaction logic</p>
          <h2>Designed for small teams that need trust quickly.</h2>
        </div>
        <FeatureList items={modernFeatures} />
      </section>

      <section className="section section--dark" id="work">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Reusable proof index</p>
            <h2>Cards for products, services, case studies, launches, or public notes.</h2>
          </div>
          <ExternalLink size={20} aria-hidden="true" />
        </div>
        <WorkGrid items={modernWork} />
      </section>

      <SiteFooter tone="dark" />
    </main>
  );
}
