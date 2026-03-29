import { sidebarNav, type SidebarSectionId } from "../data/dashboardContent";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  activeId: SidebarSectionId;
  onNavigate: (id: SidebarSectionId) => void;
};

export function Sidebar({ open, onClose, activeId, onNavigate }: SidebarProps) {
  return (
    <>
      <button
        type="button"
        className="sidebar__backdrop"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={onClose}
        data-visible={open}
      />
      <aside
        className="sidebar"
        id="app-sidebar"
        aria-label="Main navigation"
        data-open={open}
      >
        <div className="sidebar__brand">
          <span className="sidebar__logo" aria-hidden />
          <div>
            <p className="sidebar__name">Finboard</p>
            <p className="sidebar__role">Personal finance</p>
          </div>
        </div>

        <nav className="sidebar__nav" aria-label="App sections">
          <ul>
            {sidebarNav.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`sidebar__link ${item.id === activeId ? "sidebar__link--active" : ""}`}
                  aria-current={item.id === activeId ? "page" : undefined}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <p className="sidebar__footer-label">Layout demo</p>
          <p className="sidebar__footer-note">Sidebar collapses on small screens</p>
        </div>
      </aside>
    </>
  );
}
