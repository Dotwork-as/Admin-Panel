export interface StatPoint {
  id: string;
  label: string;
  value: number;
  format: "currency" | "number" | "percent";
  change: number;
  trend: number[];
  accent: "indigo" | "fuchsia" | "emerald" | "amber";
}

export const KPI_STATS: StatPoint[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: 48290,
    format: "currency",
    change: 12.5,
    trend: [22, 28, 24, 32, 30, 36, 40, 38, 44, 48, 46, 52],
    accent: "indigo",
  },
  {
    id: "users",
    label: "Active users",
    value: 8421,
    format: "number",
    change: 8.2,
    trend: [50, 55, 60, 58, 65, 70, 68, 75, 78, 82, 80, 84],
    accent: "fuchsia",
  },
  {
    id: "orders",
    label: "Orders",
    value: 1284,
    format: "number",
    change: -3.1,
    trend: [60, 58, 62, 55, 50, 48, 52, 50, 45, 48, 46, 44],
    accent: "amber",
  },
  {
    id: "conversion",
    label: "Conversion",
    value: 3.42,
    format: "percent",
    change: 0.8,
    trend: [2.4, 2.6, 2.8, 2.7, 3.0, 3.1, 3.2, 3.3, 3.2, 3.4, 3.3, 3.42],
    accent: "emerald",
  },
];

export interface ChartPoint {
  label: string;
  value: number;
}

export const REVENUE_CHART: ChartPoint[] = [
  { label: "Jan", value: 28 },
  { label: "Feb", value: 32 },
  { label: "Mar", value: 30 },
  { label: "Apr", value: 38 },
  { label: "May", value: 42 },
  { label: "Jun", value: 48 },
  { label: "Jul", value: 45 },
  { label: "Aug", value: 52 },
  { label: "Sep", value: 58 },
  { label: "Oct", value: 55 },
  { label: "Nov", value: 64 },
  { label: "Dec", value: 72 },
];

export type ActivityKind = "approval" | "user" | "billing" | "alert" | "deploy";

export interface ActivityItem {
  id: string;
  actorName: string;
  actorInitials: string;
  action: string;
  target: string;
  kind: ActivityKind;
  minutesAgo: number;
}

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "act-1",
    actorName: "Sarah Chen",
    actorInitials: "SC",
    action: "approved invoice",
    target: "INV-2034",
    kind: "approval",
    minutesAgo: 3,
  },
  {
    id: "act-2",
    actorName: "Marcus Reyes",
    actorInitials: "MR",
    action: "invited",
    target: "3 new teammates",
    kind: "user",
    minutesAgo: 18,
  },
  {
    id: "act-3",
    actorName: "Priya Patel",
    actorInitials: "PP",
    action: "shipped",
    target: "v0.4.2 to production",
    kind: "deploy",
    minutesAgo: 42,
  },
  {
    id: "act-4",
    actorName: "Lena Hoffmann",
    actorInitials: "LH",
    action: "flagged",
    target: "duplicate charge on ACC-918",
    kind: "alert",
    minutesAgo: 67,
  },
  {
    id: "act-5",
    actorName: "Diego Alvarez",
    actorInitials: "DA",
    action: "updated billing for",
    target: "Northwind Co.",
    kind: "billing",
    minutesAgo: 94,
  },
  {
    id: "act-6",
    actorName: "Aiko Tanaka",
    actorInitials: "AT",
    action: "approved invoice",
    target: "INV-2031",
    kind: "approval",
    minutesAgo: 128,
  },
];

export interface NavItemData {
  href: string;
  label: string;
  iconName:
    | "dashboard"
    | "design"
    | "users"
    | "analytics"
    | "transactions"
    | "reports"
    | "settings";
  badge?: number;
}

export const NAV_ITEMS: NavItemData[] = [
  { href: "/dashboard", label: "Dashboard", iconName: "dashboard" },
  { href: "/design-system", label: "Design System", iconName: "design" },
  { href: "/dashboard/users", label: "Users", iconName: "users", badge: 4 },
  { href: "/dashboard/analytics", label: "Analytics", iconName: "analytics" },
  {
    href: "/dashboard/transactions",
    label: "Transactions",
    iconName: "transactions",
    badge: 12,
  },
  { href: "/dashboard/reports", label: "Reports", iconName: "reports" },
  { href: "/dashboard/settings", label: "Settings", iconName: "settings" },
];
