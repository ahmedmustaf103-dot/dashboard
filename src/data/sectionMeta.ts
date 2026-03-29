import type { SidebarSectionId } from "./dashboardContent";

export const sectionMeta: Record<SidebarSectionId, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Users, revenue, charts, and account activity",
  },
  analytics: {
    title: "Analytics",
    subtitle: "Trends and category breakdowns",
  },
  reports: {
    title: "Reports",
    subtitle: "Statements and exportable summaries",
  },
  settings: {
    title: "Settings",
    subtitle: "Profile, notifications, and connected accounts",
  },
};

type PlaceholderSection = Exclude<SidebarSectionId, "dashboard">;

const sectionPlaceholder: Record<
  PlaceholderSection,
  { title: string; description: string }
> = {
  analytics: {
    title: "Analytics",
    description:
      "Drop in charts, date ranges, and category comparisons here. This view is wired for layout only.",
  },
  reports: {
    title: "Reports",
    description: "Monthly PDFs, tax summaries, and CSV exports can live in this panel.",
  },
  settings: {
    title: "Settings",
    description:
      "Theme, currency, categories, and bank connections — scaffold your forms in this area.",
  },
};

export function getSectionPlaceholder(
  id: SidebarSectionId
): { title: string; description: string } | null {
  if (id === "dashboard") return null;
  return sectionPlaceholder[id];
}
