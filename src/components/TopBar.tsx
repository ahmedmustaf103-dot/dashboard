type TopBarProps = {
  onMenuClick: () => void;
  menuExpanded: boolean;
  title: string;
  subtitle: string;
};

export function TopBar({ onMenuClick, menuExpanded, title, subtitle }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          type="button"
          className="topbar__menu"
          onClick={onMenuClick}
          aria-expanded={menuExpanded}
          aria-controls="app-sidebar"
        >
          <span className="visually-hidden">
            {menuExpanded ? "Close menu" : "Open menu"}
          </span>
          <span className="topbar__menu-icon" aria-hidden />
        </button>
        <div className="topbar__titles">
          <h1 className="topbar__title">{title}</h1>
          <p className="topbar__subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="topbar__center">
        <label className="topbar__search">
          <span className="visually-hidden">Search</span>
          <input
            type="search"
            placeholder="Search…"
            autoComplete="off"
            className="topbar__search-input"
          />
        </label>
      </div>

      <div className="topbar__actions">
        <button type="button" className="topbar__icon-btn" aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <button type="button" className="topbar__icon-btn" aria-label="Account menu">
          <span className="topbar__avatar" aria-hidden>
            AC
          </span>
        </button>
      </div>
    </header>
  );
}
