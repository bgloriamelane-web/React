export default function EmptyState({ query, activeTag, onClear }) {
  const hasFilters = Boolean(query?.trim()) || Boolean(activeTag);
  return (
    <div className="empty">
      <div className="empty-title">{hasFilters ? "No matches." : "Your notes will show up here."}</div>
      <div className="empty-sub">
        {hasFilters
          ? "Try a different search or clear filters."
          : "Create your first note — quick, colorful, and always saved."}
      </div>
      {hasFilters ? (
        <button className="btn" type="button" onClick={onClear}>
          Clear filters
        </button>
      ) : null}
    </div>
  );
}

