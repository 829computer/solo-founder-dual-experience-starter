# Solo Founder Dual Experience Starter

A polished open-source Next.js website starter for solo founders, indie hackers, consultants, startup studios, and small teams that need a serious web presence quickly.

Most commercial website templates in this category cost dozens of dollars before you even begin rewriting copy, fixing responsive issues, removing generic sections, or adapting the structure to your actual business. This starter gives you a cleaner base: two production-minded page systems, realistic startup copy patterns, responsive guardrails, and documentation that explains how to adapt it.

The demo brand is fictional: **Aster Labs**, an independent startup studio. Replace it with your own public-safe business content and keep the structure.

## What You Get

- A landing-style modern page for positioning, offers, products, services, launches, or proof
- A trust-building resource page for notes, case studies, docs, changelogs, essays, or founder thinking
- A homepage that explains the dual-experience architecture
- A small content module so you can replace the fictional company without hunting through every component
- Professional repo docs in English and Simplified Chinese
- A generic privacy audit script for placeholder checks
- A clean Next.js, React, and TypeScript setup

## Why It Works For Many Businesses

Most early companies need two things at the same time:

1. A clear page that sells the offer.
2. A deeper page that proves the company has substance.

This pattern fits many business types because the layout is not tied to one industry. You can adapt it for:

- SaaS tools
- agencies and studios
- solo consulting businesses
- AI automation services
- education products
- research tools
- creator-led companies
- boutique service businesses
- productized services

The modern page is built for clarity and conversion. The archive page is built for trust, education, and long-term credibility.

## Routes

```text
/          Overview and repo positioning
/modern    Sales-ready startup page
/archive   Resource hub / archive-style page
```

## Design Direction

### Modern System

Use this for the page that needs to make the offer obvious.

It includes:

- strong first-viewport positioning
- clear primary and secondary actions
- metrics and proof blocks
- reusable cards for products, services, launches, or case studies
- dark, focused visual language

### Archive System

Use this for the page that makes the company feel thoughtful and credible.

It includes:

- calmer editorial spacing
- category filters
- metadata-forward cards
- a resource or case-note index
- a quieter, archive-like visual language

## Tech Stack

- Next.js
- React
- TypeScript
- CSS custom properties
- lucide-react icons

The starter intentionally avoids CMS adapters, auth, analytics, databases, and environment variables so founders can inspect it quickly and add only what they need.

## Project Structure

```text
src/
  app/
    page.tsx          # overview page
    modern/page.tsx   # sales-ready startup page
    archive/page.tsx  # resource hub / archive page
    globals.css       # design tokens and responsive layout rules
  components/
    feature-list.tsx
    site-shell.tsx
  data/
    site.ts           # fictional content and reusable page data
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run check
```

This runs linting, type checking, and production build.

You can also run:

```bash
npm run audit:privacy
```

The included audit command only checks generic placeholder tokens. Before publishing a fork, run your own private denylist scan for real names, real emails, real phone numbers, real domains, customer names, platform handles, deployment IDs, analytics IDs, and internal project names.

## Sanitization Notes

This repository is designed to be public-safe:

- no real person names
- no real company contact details
- no real customer references
- no real product secrets
- no real social platform accounts
- no production deployment metadata

The business copy is intentionally fictional. The reusable value is in the structure, visual system, responsive behavior, and documentation.

## Adapting It For Your Company

Recommended path:

1. Replace `src/data/site.ts` with your business name, offer, proof points, and resources.
2. Update the metadata in `src/app/layout.tsx`.
3. Rename the demo routes only if your business needs different language.
4. Run `npm run check`.
5. Run your own private information scan before publishing.
6. Deploy to your preferred hosting platform.

## License

MIT
