import {
  Archive,
  ArrowUpRight,
  Blocks,
  BookOpenText,
  Boxes,
  CalendarDays,
  CircuitBoard,
  Compass,
  DatabaseZap,
  FileText,
  GalleryHorizontalEnd,
  Layers3,
  LucideIcon,
  Network,
  PanelsTopLeft,
  RadioTower,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export type Feature = {
  title: string;
  description: string;
  meta: string;
  icon: LucideIcon;
};

export type WorkItem = {
  title: string;
  category: string;
  description: string;
  year: string;
};

export const brand = {
  name: "Aster Labs",
  shortName: "AL",
  email: "hello@example.org",
  location: "Independent Startup Studio",
  description:
    "A fictional solo-founder studio used to demonstrate a polished, reusable startup website starter.",
};

export const navItems = [
  { href: "/", label: "Overview" },
  { href: "/modern", label: "Modern System" },
  { href: "/archive", label: "Archive System" },
];

export const modernFeatures: Feature[] = [
  {
    title: "Signal-first landing",
    description:
      "A first viewport that makes the organization, active work, and primary paths clear without relying on decorative copy.",
    meta: "Brand orientation",
    icon: RadioTower,
  },
  {
    title: "Operational content grid",
    description:
      "A modular index for releases, case studies, field notes, or product updates with stable responsive columns.",
    meta: "Reusable layout",
    icon: PanelsTopLeft,
  },
  {
    title: "Action hierarchy",
    description:
      "Primary and secondary actions are visually separated so readers can scan, compare, and move quickly.",
    meta: "UX structure",
    icon: ArrowUpRight,
  },
];

export const archiveFeatures: Feature[] = [
  {
    title: "Museum-style framing",
    description:
      "A quiet editorial rhythm for long-lived material such as research notes, documentation, collections, and records.",
    meta: "Archive interface",
    icon: Archive,
  },
  {
    title: "Taxonomy as navigation",
    description:
      "Category filters behave like a reading table of contents, with equal-width mobile controls and a side rail on desktop.",
    meta: "Information design",
    icon: BookOpenText,
  },
  {
    title: "Detail-safe cards",
    description:
      "Cards preserve date, type, and status metadata without collapsing into narrow desktop columns or clipped mobile text.",
    meta: "Responsive guardrail",
    icon: ShieldCheck,
  },
];

export const modernWork: WorkItem[] = [
  {
    title: "Atlas Console",
    category: "Product",
    description:
      "A compact dashboard concept for comparing structured content streams and internal review states.",
    year: "2026",
  },
  {
    title: "Northline Dataset",
    category: "Research",
    description:
      "A fictional data product presented through dense but readable cards, metrics, and release notes.",
    year: "2026",
  },
  {
    title: "Field Relay",
    category: "Prototype",
    description:
      "A responsive interaction pattern for teams coordinating updates across product, content, and operations.",
    year: "2025",
  },
];

export const archiveWork: WorkItem[] = [
  {
    title: "Index of Urban Light",
    category: "Collection",
    description:
      "A fictional archive entry showing how a calm visual language can support layered cultural metadata.",
    year: "Vol. 04",
  },
  {
    title: "Reading Room Notes",
    category: "Essay",
    description:
      "A text-forward card system designed for excerpts, summaries, and reflective documentation.",
    year: "Vol. 03",
  },
  {
    title: "Material Memory",
    category: "Catalog",
    description:
      "A collection pattern with disciplined spacing, restrained color, and stable multilingual rhythm.",
    year: "Vol. 02",
  },
];

export const templatePrinciples = [
  {
    title: "Launch faster than buying a template",
    description:
      "Most paid website templates still need days of cleanup. This starter ships with structure, copy patterns, and responsive behavior already wired.",
    icon: DatabaseZap,
  },
  {
    title: "Cover both sales and substance",
    description:
      "Use the modern page to sell the offer. Use the archive page to prove depth through notes, case studies, docs, or resources.",
    icon: Layers3,
  },
  {
    title: "Built for tiny teams",
    description:
      "Content lives in a small data module, so founders can replace the demo company without rebuilding the interface.",
    icon: Blocks,
  },
];

export const systemMap = [
  { label: "Audience", value: "Solo founders, startup studios, consultants, and indie builders", icon: Sparkles },
  { label: "Structure", value: "Overview, sales-ready modern page, trust-building archive page", icon: Network },
  { label: "Use cases", value: "SaaS, agencies, expert services, education products, research tools", icon: Boxes },
  { label: "Stack", value: "Next.js, React, TypeScript, CSS modules via global tokens", icon: CircuitBoard },
  { label: "Docs", value: "English README, Simplified Chinese README, design notes", icon: FileText },
  { label: "Maintenance", value: "Privacy audit script for common source-brand residue", icon: CalendarDays },
  { label: "Experience", value: "Two distinct UI systems sharing one content strategy", icon: Compass },
  { label: "Presentation", value: "Professional repo structure for public GitHub sharing", icon: GalleryHorizontalEnd },
];
