import Icon from "./Icon.jsx";

export default function TopBar({
  query,
  onQueryChange,
  theme,
  onToggleTheme,
  onToggleSidebar,
}) {
  const isDark = theme === "dark";
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn" type="button" onClick={onToggleSidebar} aria-label="Menu">
          <Icon name="menu" />
        </button>
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">Keep</span>
          <span className="brand-subtle">Clone</span>
        </div>
      </div>

      <div className="topbar-center">
        <div className="search">
          <Icon name="search" className="search-icon" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="search-input"
            placeholder="Search notes"
            aria-label="Search notes"
          />
          {query ? (
            <button className="icon-btn icon-btn-sm" type="button" onClick={() => onQueryChange("")} aria-label="Clear search">
              <Icon name="x" size={18} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-btn" type="button" onClick={onToggleTheme} aria-label="Toggle dark mode">
          <Icon name={isDark ? "sun" : "moon"} />
        </button>
      </div>
    </header>
  );
}

