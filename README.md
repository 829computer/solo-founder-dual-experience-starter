# Solo Founder Starter / Official Homepage

**English** | [简体中文](README.zh-CN.md)

A polished open-source Next.js starter for solo founders who want to begin with a credible official homepage.

The first public asset of a one-person company does not have to be complicated. It should look serious, explain the offer, and give people a place to understand what you are building. This starter gives you that front door: a sales-ready official homepage, a trust-building resource hub, realistic startup copy patterns, responsive guardrails, and documentation that explains how to adapt it.

Most commercial homepage templates in this category cost dozens of dollars before you even begin rewriting copy, fixing responsive issues, removing generic sections, or adapting the structure to your actual business. This repo is built to be forked directly: replace **Aster Labs** with your own company, keep the structure, and ship a more credible official presence faster.

## Preview

![Modern official homepage preview](public/screenshots/modern-preview.png)

![Archive-style resource hub preview](public/screenshots/archive-preview.png)

## What You Get

- A landing-style official homepage for positioning, offers, products, services, launches, or proof
- A trust-building resource page for notes, case studies, docs, changelogs, essays, or founder thinking
- An overview page that explains the reusable homepage architecture
- A small content module so you can replace the demo company without hunting through every component
- Professional repo docs in English and Simplified Chinese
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
    site.ts           # demo content and reusable page data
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

## Use It Directly

This starter is intentionally structured so you can fork it and adapt it without rebuilding the whole site:

- replace the demo company name
- rewrite the offer and proof points
- swap the resource cards for your own docs, case notes, or essays
- keep the official homepage and resource hub pattern
- deploy when the content feels credible enough to be your public front door

## Adapting It For Your Company

Recommended path:

1. Replace `src/data/site.ts` with your business name, offer, proof points, and resources.
2. Update the metadata in `src/app/layout.tsx`.
3. Rename the demo routes only if your business needs different language.
4. Run `npm run check`.
5. Deploy to your preferred hosting platform.

## License

MIT
