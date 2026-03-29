export const sidebarNav = [
  { id: "dashboard", label: "Dashboard" },
  { id: "analytics", label: "Analytics" },
  { id: "reports", label: "Reports" },
  { id: "settings", label: "Settings" },
] as const;

export type SidebarSectionId = (typeof sidebarNav)[number]["id"];
