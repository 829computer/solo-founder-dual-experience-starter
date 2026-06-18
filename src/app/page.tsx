import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { brand, systemMap, templatePrinciples } from "@/data/site";

export default function HomePage() {
  return (
    <main className="home-page">
      <SiteHeader tone="light" />

      <section className="home-hero">
        <div className="home-hero__visual" aria-hidden="true">
          <div className="orbital-map">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="home-hero__content">
          <p className="eyebrow">Open-source startup website starter</p>
          <h1>{brand.name}</h1>
          <p>
            A polished dual-mode website starter for solo founders, indie builders, and small startup teams
            who need a serious web presence without spending days wrestling with a generic paid template.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" href="/modern">
              Modern system
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button--secondary" href="/archive">
              Archive system
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--intro">
        <div className="section-heading">
          <p className="eyebrow">Why founders can reuse it</p>
          <h2>One starter for selling the offer and proving the depth behind it.</h2>
        </div>
        <div className="principle-grid">
          {templatePrinciples.map((item) => {
            const Icon = item.icon;

            return (
              <article className="principle-card" key={item.title}>
                <Icon size={20} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section--matrix">
        <div className="section-heading">
          <p className="eyebrow">Repository map</p>
          <h2>Built to fork, customize, launch, and keep improving.</h2>
        </div>
        <div className="system-map">
          {systemMap.map((item) => {
            const Icon = item.icon;

            return (
              <div className="system-map__item" key={item.label}>
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
                <p>{item.value}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="privacy-band">
        <ShieldCheck size={22} aria-hidden="true" />
        <div>
          <h2>Sanitized by design</h2>
          <p>
            The demo uses fictional names, placeholder contacts, generated interface copy, and a generic
            audit script so the starter can be shared publicly without leaking private company details.
          </p>
        </div>
        <Code2 size={22} aria-hidden="true" />
      </section>

      <SiteFooter tone="light" />
    </main>
  );
}
