import Link from "next/link";
import { ArrowRight, BookMarked, Landmark, ScrollText } from "lucide-react";
import { FeatureList, WorkGrid } from "@/components/feature-list";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { archiveFeatures, archiveWork } from "@/data/site";

const categories = ["All", "Collections", "Essays", "Catalogs", "Notes"];

export default function ArchivePage() {
  return (
    <main className="archive-page">
      <SiteHeader tone="archive" />

      <section className="archive-hero">
        <div className="archive-hero__plate" aria-hidden="true">
          <Landmark size={42} />
          <div />
        </div>
        <div className="archive-hero__copy">
          <p className="eyebrow">Trust-building resource hub</p>
          <h1>A calmer system for case notes, resources, docs, and founder thinking.</h1>
          <p>
            Many startup websites stop at a landing page. This mode gives founders a place to show
            substance: resources, essays, changelogs, research notes, and public operating documents.
          </p>
          <div className="hero-actions">
            <Link className="button button--archive" href="#catalog">
              Browse resources
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button--archive-secondary" href="/">
              Back to overview
            </Link>
          </div>
        </div>
      </section>

      <section className="archive-band">
        <div>
          <BookMarked size={22} aria-hidden="true" />
          <span>Editorial depth</span>
        </div>
        <div>
          <ScrollText size={22} aria-hidden="true" />
          <span>Structured metadata</span>
        </div>
        <div>
          <Landmark size={22} aria-hidden="true" />
          <span>Institutional calm</span>
        </div>
      </section>

      <section className="section section--archive">
        <div className="section-heading">
          <p className="eyebrow">Information architecture</p>
          <h2>A serious business can sell clearly and still publish thoughtfully.</h2>
        </div>
        <FeatureList items={archiveFeatures} />
      </section>

      <section className="section section--archive archive-layout" id="catalog">
        <aside className="archive-filter" aria-label="Catalog filters">
          {categories.map((category) => (
            <button key={category} type="button">
              {category}
            </button>
          ))}
        </aside>
        <div>
          <div className="section-heading">
            <p className="eyebrow">Fictional resource index</p>
            <h2>Reusable cards for docs, case notes, essays, and customer education.</h2>
          </div>
          <WorkGrid items={archiveWork} />
        </div>
      </section>

      <SiteFooter tone="archive" />
    </main>
  );
}
