import { Feature, WorkItem } from "@/data/site";

export function FeatureList({ items }: { items: Feature[] }) {
  return (
    <div className="feature-list">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <article className="feature-card" key={item.title}>
            <div className="feature-card__icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.8} />
            </div>
            <p className="eyebrow">{item.meta}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        );
      })}
    </div>
  );
}

export function WorkGrid({ items }: { items: WorkItem[] }) {
  return (
    <div className="work-grid">
      {items.map((item) => (
        <article className="work-card" key={item.title}>
          <div className="work-card__meta">
            <span>{item.category}</span>
            <span>{item.year}</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}
