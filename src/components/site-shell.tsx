import Link from "next/link";
import { brand, navItems } from "@/data/site";

export function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" | "archive" }) {
  return (
    <header className={`site-header site-header--${tone}`}>
      <Link className="brand-mark" href="/" aria-label={`${brand.name} home`}>
        <span>{brand.shortName}</span>
      </Link>
      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter({ tone = "light" }: { tone?: "light" | "dark" | "archive" }) {
  return (
    <footer className={`site-footer site-footer--${tone}`}>
      <div>
        <strong>{brand.name}</strong>
        <p>{brand.description}</p>
      </div>
      <div className="footer-meta">
        <span>{brand.location}</span>
        <span>{brand.email}</span>
      </div>
    </footer>
  );
}
