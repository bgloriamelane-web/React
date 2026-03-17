import { useState } from "react";
import NoteCard from "./NoteCard.jsx";

export default function NotesGrid({
  notes,
  onDelete,
  onUpdate,
  onTogglePin,
  draggable = false,
  onReorder,
}) {
  const [dragId, setDragId] = useState(null);

  function handleDragStart(id) {
    if (!draggable) return;
    setDragId(id);
  }

  function handleDragOver(event, overId) {
    if (!draggable) return;
    event.preventDefault();
    if (!dragId || dragId === overId) return;
    if (!onReorder) return;

    const ids = notes.map((n) => n.id);
    const from = ids.indexOf(dragId);
    const to = ids.indexOf(overId);
    if (from === -1 || to === -1 || from === to) return;

    const next = [...ids];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onReorder(next);
  }

  function handleDrop() {
    setDragId(null);
  }

  const pinned = notes.filter((n) => n.pinned);
  const others = notes.filter((n) => !n.pinned);

  return (
    <section className="notes">
      {pinned.length ? <div className="section-label">PINNED</div> : null}
      <div className="masonry" aria-label="Pinned notes">
        {pinned.map((n) => (
          <div
            key={n.id}
            className={`masonry-item ${dragId === n.id ? "is-dragging" : ""}`}
            draggable={draggable}
            onDragStart={() => handleDragStart(n.id)}
            onDragOver={(e) => handleDragOver(e, n.id)}
            onDrop={handleDrop}
          >
            <NoteCard
              note={n}
              onDelete={() => onDelete(n.id)}
              onUpdate={(patch) => onUpdate(n.id, patch)}
              onTogglePin={() => onTogglePin(n.id)}
            />
          </div>
        ))}
      </div>
      {pinned.length && others.length ? <div className="section-label">OTHERS</div> : null}
      {others.length ? (
        <div className="masonry" aria-label="Other notes">
          {others.map((n) => (
            <div
              key={n.id}
              className={`masonry-item ${dragId === n.id ? "is-dragging" : ""}`}
              draggable={draggable}
              onDragStart={() => handleDragStart(n.id)}
              onDragOver={(e) => handleDragOver(e, n.id)}
              onDrop={handleDrop}
            >
              <NoteCard
                note={n}
                onDelete={() => onDelete(n.id)}
                onUpdate={(patch) => onUpdate(n.id, patch)}
                onTogglePin={() => onTogglePin(n.id)}
              />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

