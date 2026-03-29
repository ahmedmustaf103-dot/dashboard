import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { DashboardHeroNavTarget } from "./components/DashboardHero";
import { DashboardHome } from "./components/DashboardHome";
import { SectionPlaceholder } from "./components/SectionPlaceholder";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { type SidebarSectionId } from "./data/dashboardContent";
import { getSectionPlaceholder, sectionMeta } from "./data/sectionMeta";
import { useBodyScrollLockWhen } from "./hooks/useBodyScrollLockWhen";

function scrollToDashboardAnchor(id: string) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SidebarSectionId>("dashboard");
  const [dashboardHeroPill, setDashboardHeroPill] = useState<"overview" | "accounts">("overview");
  const pendingDashboardScrollId = useRef<string | null>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);

  const heroActivePill: DashboardHeroNavTarget = useMemo(() => {
    if (activeSection === "analytics") return "this-month";
    if (activeSection === "dashboard") {
      return dashboardHeroPill === "accounts" ? "accounts" : "overview";
    }
    return "overview";
  }, [activeSection, dashboardHeroPill]);

  const handleSectionChange = useCallback((id: SidebarSectionId) => {
    setActiveSection(id);
    if (id === "dashboard") {
      setDashboardHeroPill("overview");
    }
  }, []);

  const handleHeroNavigate = useCallback(
    (target: DashboardHeroNavTarget) => {
      closeMenu();
      if (target === "this-month") {
        setActiveSection("analytics");
        return;
      }
      const anchorId = target === "overview" ? "dashboard-overview" : "accounts";
      setDashboardHeroPill(target === "overview" ? "overview" : "accounts");
      if (activeSection === "dashboard") {
        scrollToDashboardAnchor(anchorId);
        return;
      }
      pendingDashboardScrollId.current = anchorId;
      setActiveSection("dashboard");
    },
    [activeSection, closeMenu]
  );

  useEffect(() => {
    if (activeSection !== "dashboard" || !pendingDashboardScrollId.current) return;
    const id = pendingDashboardScrollId.current;
    pendingDashboardScrollId.current = null;
    const run = () => scrollToDashboardAnchor(id);
    requestAnimationFrame(() => requestAnimationFrame(run));
  }, [activeSection]);

  const top = useMemo(() => sectionMeta[activeSection], [activeSection]);
  const placeholder = useMemo(() => getSectionPlaceholder(activeSection), [activeSection]);

  useBodyScrollLockWhen(menuOpen, closeMenu);

  return (
    <div className="app-shell">
      <Sidebar
        open={menuOpen}
        onClose={closeMenu}
        activeId={activeSection}
        onNavigate={handleSectionChange}
      />
      <div className="app-main">
        <TopBar
          onMenuClick={toggleMenu}
          menuExpanded={menuOpen}
          title={top.title}
          subtitle={top.subtitle}
        />
        <main className="main-content" id="main-content">
          {activeSection === "dashboard" && (
            <DashboardHome onHeroNavigate={handleHeroNavigate} heroActivePill={heroActivePill} />
          )}

          {placeholder && (
            <div className="main-content__inner">
              <SectionPlaceholder title={placeholder.title} description={placeholder.description} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
