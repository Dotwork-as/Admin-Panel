import type { BadgeTone, Option } from "@/components/ui";

export type ComponentStatus = "stable" | "beta" | "deprecated";
export type ComponentVisibility = "public" | "internal" | "private";

export interface DesignComponentRow {
  id: string;
  name: string;
  category: string;
  status: ComponentStatus;
  version: string;
  owner: string;
  frameworks: string[];
  updatedAt: string;
}

export const CATEGORY_OPTIONS: Option[] = [
  { label: "Actions", value: "actions" },
  { label: "Inputs", value: "inputs" },
  { label: "Layout", value: "layout" },
  { label: "Navigation", value: "navigation" },
  { label: "Feedback", value: "feedback" },
  { label: "Data Display", value: "data-display" },
  { label: "Overlays", value: "overlays" },
];

export const STATUS_OPTIONS: Option[] = [
  { label: "Stable", value: "stable", description: "Production ready" },
  { label: "Beta", value: "beta", description: "Usable, still changing" },
  { label: "Deprecated", value: "deprecated", description: "Avoid in new work" },
];

export const FRAMEWORK_OPTIONS: Option[] = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Angular", value: "angular" },
  { label: "Svelte", value: "svelte" },
  { label: "Solid", value: "solid" },
  { label: "Web Components", value: "web-components" },
];

export const VISIBILITY_OPTIONS: Option[] = [
  { label: "Public", value: "public", description: "Visible to everyone" },
  { label: "Internal", value: "internal", description: "Org members only" },
  { label: "Private", value: "private", description: "Just your team" },
];

export const STATUS_TONE: Record<ComponentStatus, BadgeTone> = {
  stable: "emerald",
  beta: "amber",
  deprecated: "rose",
};

/** Resolve an option value to its human label, falling back to the raw value. */
export function labelFor(options: Option[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

export const COMPONENTS: DesignComponentRow[] = [
  {
    id: "cmp-001",
    name: "Primary Button",
    category: "actions",
    status: "stable",
    version: "3.2.0",
    owner: "Sarah Chen",
    frameworks: ["react", "vue", "angular"],
    updatedAt: "2026-05-12",
  },
  {
    id: "cmp-002",
    name: "Text Field",
    category: "inputs",
    status: "stable",
    version: "2.8.1",
    owner: "Marcus Reyes",
    frameworks: ["react", "svelte"],
    updatedAt: "2026-05-20",
  },
  {
    id: "cmp-003",
    name: "Combobox",
    category: "inputs",
    status: "beta",
    version: "0.9.0",
    owner: "Priya Patel",
    frameworks: ["react"],
    updatedAt: "2026-05-25",
  },
  {
    id: "cmp-004",
    name: "Data Grid",
    category: "data-display",
    status: "beta",
    version: "1.4.0",
    owner: "Diego Alvarez",
    frameworks: ["react", "vue"],
    updatedAt: "2026-04-30",
  },
  {
    id: "cmp-005",
    name: "Toast",
    category: "feedback",
    status: "stable",
    version: "4.0.2",
    owner: "Aiko Tanaka",
    frameworks: ["react", "vue", "solid", "web-components"],
    updatedAt: "2026-05-18",
  },
  {
    id: "cmp-006",
    name: "Accordion",
    category: "layout",
    status: "stable",
    version: "2.1.0",
    owner: "Lena Hoffmann",
    frameworks: ["react", "angular"],
    updatedAt: "2026-03-22",
  },
  {
    id: "cmp-007",
    name: "Legacy Modal",
    category: "overlays",
    status: "deprecated",
    version: "1.0.9",
    owner: "Sarah Chen",
    frameworks: ["react"],
    updatedAt: "2025-11-08",
  },
  {
    id: "cmp-008",
    name: "Tabs",
    category: "navigation",
    status: "stable",
    version: "3.0.0",
    owner: "Marcus Reyes",
    frameworks: ["react", "vue", "svelte"],
    updatedAt: "2026-05-02",
  },
  {
    id: "cmp-009",
    name: "Date Picker",
    category: "inputs",
    status: "beta",
    version: "0.6.3",
    owner: "Priya Patel",
    frameworks: ["react", "vue"],
    updatedAt: "2026-05-27",
  },
  {
    id: "cmp-010",
    name: "Breadcrumbs",
    category: "navigation",
    status: "stable",
    version: "1.9.0",
    owner: "Diego Alvarez",
    frameworks: ["react", "angular", "solid"],
    updatedAt: "2026-04-14",
  },
  {
    id: "cmp-011",
    name: "Skeleton Loader",
    category: "feedback",
    status: "stable",
    version: "2.3.1",
    owner: "Aiko Tanaka",
    frameworks: ["react", "svelte"],
    updatedAt: "2026-05-09",
  },
  {
    id: "cmp-012",
    name: "Old Carousel",
    category: "data-display",
    status: "deprecated",
    version: "0.4.0",
    owner: "Lena Hoffmann",
    frameworks: ["react"],
    updatedAt: "2025-09-30",
  },
];
