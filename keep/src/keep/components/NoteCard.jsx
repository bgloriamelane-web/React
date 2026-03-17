import { useMemo, useState } from "react";
import Icon from "./Icon.jsx";
import ColorPicker from "./ColorPicker.jsx";

function formatDate(ms) {
  try {
    return new Date(ms).toLocaleString(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

function toLocalInput(ms) {
  if (!ms) return "";
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const h = pad(d.getHours());
  const min = pad(d.getMinutes());
  return `${y}-${m}-${day}T${h}:${min}`;
}

export default function NoteCard({ note, onDelete, onUpdate, onTogglePin }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(note.title ?? "");
  const [draftContent, setDraftContent] = useState(note.content ?? "");
  const [draftTags, setDraftTags] = useState((note.tags ?? []).join(", "));
  const [draftReminder, setDraftReminder] = useState(toLocalInput(note.reminderAt));

  const meta = useMemo(() => {
    const updated = note.updatedAt ?? note.createdAt ?? 0;
    return { updatedLabel: updated ? formatDate(updated) : "" };
  }, [note.createdAt, note.updatedAt]);

  function parseReminder(value) {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const ms = Date.parse(trimmed);
    if (Number.isNaN(ms)) return null;
    return ms;
  }

  function startEdit() {
    setDraftTitle(note.title ?? "");
    setDraftContent(note.content ?? "");
    setDraftTags((note.tags ?? []).join(", "));
    setDraftReminder(toLocalInput(note.reminderAt));
    setIsEditing(true);
  }

  function saveEdit() {
    const tags = draftTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 8);
    const reminderAt = parseReminder(draftReminder);
    onUpdate({
      title: draftTitle.trim(),
      content: draftContent.trim(),
      tags,
      reminderAt,
    });
    setIsEditing(false);
  }

  return (
    <article className={`note card color-${note.color ?? "default"} ${note.pinned ? "is-pinned" : ""}`}>
      <div className="note-head">
        <button
          type="button"
          className={`icon-btn icon-btn-sm ${note.pinned ? "is-active" : ""}`}
          onClick={onTogglePin}
          aria-label={note.pinned ? "Unpin note" : "Pin note"}
        >
          <Icon name="pin" size={18} />
        </button>
      </div>

      {isEditing ? (
        <div className="note-edit">
          <input
            className="note-title-input"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Title"
            aria-label="Edit title"
          />
          <textarea
            className="note-body-input"
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
            placeholder="Take a note..."
            rows={4}
            aria-label="Edit content"
          />
          <div className="note-edit-row">
            <input
              className="tag-input tag-input-sm"
              value={draftTags}
              onChange={(e) => setDraftTags(e.target.value)}
              placeholder="Labels"
              aria-label="Edit labels"
            />
          </div>
          <div className="note-edit-row">
            <input
              className="tag-input tag-input-sm"
              type="datetime-local"
              value={draftReminder}
              onChange={(e) => setDraftReminder(e.target.value)}
              aria-label="Edit reminder"
            />
          </div>
          <div className="note-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="btn" type="button" onClick={saveEdit}>
              Save
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="note-body" onClick={startEdit} aria-label="Edit note">
          {note.title ? <div className="note-title">{note.title}</div> : null}
          {note.content ? <div className="note-content">{note.content}</div> : null}
          {note.tags?.length ? (
            <div className="note-tags" aria-label="Labels">
              {note.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </button>
      )}

      <div className="note-foot">
        <div className="note-meta" title="Last edited">
          {meta.updatedLabel}
        </div>
        <div className="note-foot-actions">
          <div className="note-color">
            <ColorPicker value={note.color ?? "default"} onChange={(c) => onUpdate({ color: c })} />
          </div>
          <button className="icon-btn icon-btn-sm" type="button" onClick={onDelete} aria-label="Delete note">
            <Icon name="trash" size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

