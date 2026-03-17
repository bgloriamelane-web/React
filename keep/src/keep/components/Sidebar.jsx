import Icon from "./Icon.jsx";

export default function Sidebar({
  isOpen,
  onClose,
  tags,
  activeTag,
  onSelectTag,
}) {
  return (
    <>
      <aside className={`sidebar ${isOpen ? "is-open" : ""}`} aria-label="Sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">Keep</div>
          <button className="icon-btn icon-btn-sm sidebar-close" type="button" onClick={onClose} aria-label="Close sidebar">
            <Icon name="x" size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <button
            type="button"
            className={`nav-item ${activeTag === null ? "is-active" : ""}`}
            onClick={() => onSelectTag(null)}
          >
            <span className="nav-dot" aria-hidden="true" />
            <span>Notes</span>
          </button>

          <button type="button" className="nav-item" disabled>
            <span className="nav-dot" aria-hidden="true" />
            <span>Reminders</span>
          </button>

          <div className="sidebar-section-heading">Labels</div>

          {tags.length ? (
            <div className="sidebar-section">
              {tags.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`nav-item ${activeTag === t ? "is-active" : ""}`}
                  onClick={() => onSelectTag(t)}
                >
                  <Icon name="tag" size={18} />
                  <span className="nav-text">{t}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="sidebar-hint">Add labels in a note to see them here.</div>
          )}

          <div className="sidebar-section">
            <button type="button" className="nav-item" disabled>
              <span className="nav-dot" aria-hidden="true" />
              <span>Edit labels</span>
            </button>
            <button type="button" className="nav-item" disabled>
              <span className="nav-dot" aria-hidden="true" />
              <span>Archive</span>
            </button>
            <button type="button" className="nav-item" disabled>
              <span className="nav-dot" aria-hidden="true" />
              <span>Bin</span>
            </button>
          </div>
        </nav>
      </aside>

      {isOpen ? <button className="backdrop" type="button" onClick={onClose} aria-label="Close sidebar" /> : null}
    </>
  );
}

