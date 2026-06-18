# Design Notes

This starter is built around a common early-stage business problem: a solo founder needs a site that can sell clearly today, while still leaving room for credibility, resources, and long-form proof tomorrow.

## Core Pattern

The starter has three surfaces:

- `Overview`: explains the reusable architecture and project purpose.
- `Modern System`: a sales-ready page for offers, products, services, launches, and proof.
- `Archive System`: a resource hub for case notes, essays, docs, changelogs, and founder thinking.

The key idea is not to ship two unrelated websites. The key idea is to support two visitor states:

- "I need to understand what this business does."
- "I want evidence that this business is thoughtful and credible."

## Why This Helps Solo Founders

Early teams often lose time on the same website problems:

- the first viewport does not explain the offer
- template sections feel generic
- mobile filters and cards break under real copy
- content gets scattered across components
- the site has no place for deeper proof beyond a landing page

This starter addresses those problems with a small, inspectable structure. Most business content lives in `src/data/site.ts`, and both visual modes share a consistent shell while keeping their own personality.

## Reusable UI/UX Lessons

- First viewport content should identify the offer immediately.
- Navigation should stay short and legible.
- Cards should preserve metadata hierarchy on desktop and mobile.
- Category controls should use stable dimensions.
- Desktop side rails should not steal the main content column.
- Mobile filters should avoid inherited desktop spacing.
- A serious business page can be persuasive without feeling like a generic marketing template.

## Sanitization Model

All copy in this repository is fictional. The placeholder organization, contact address, products, collections, and internal labels are invented for this starter.

If you adapt this repository from a private source project, run your own denylist scan before publishing. Search for:

- real names
- real contact details
- real domains
- customer or client names
- internal project names
- social platform handles
- deployment IDs
- analytics or environment values

## Extension Ideas

- Replace `src/data/site.ts` with CMS data.
- Add detail pages for cards.
- Add a pricing or booking page.
- Add a changelog section to the modern system.
- Add a reading index or documentation pattern to the archive system.
- Add localization after the core content model is stable.
