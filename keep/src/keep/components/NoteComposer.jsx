import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import ColorPicker from "./ColorPicker.jsx";

function parseTags(value) {
  return value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 8);
}

export default function NoteComposer({ onCreate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("default");
  const [pinned, setPinned] = useState(false);
  const [tagsText, setTagsText] = useState("");
  const [reminderText, setReminderText] = useState("");
  const containerRef = useRef(null);

  const tags = useMemo(() => parseTags(tagsText), [tagsText]);

  function close() {
    setIsOpen(false);
  }

  function reset() {
    setTitle("");
    setContent("");
    setColor("default");
    setPinned(false);
    setTagsText("");
    setReminderText("");
  }

  function parseReminder(value) {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const ms = Date.parse(trimmed);
    if (Number.isNaN(ms)) return null;
    return ms;
  }

  function submit() {
    const reminderAt = parseReminder(reminderText);
    onCreate({ title, content, color, pinned, tags, reminderAt });
    reset();
    close();
  }

  useEffect(() => {
    function onDocPointerDown(e) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) {
        if (title.trim() || content.trim()) submit();
        else close();
      }
    }
    document.addEventListener("pointerdown", onDocPointerDown);
    return () => document.removeEventListener("pointerdown", onDocPointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, content, color, pinned, tagsText]);

  if (!isOpen) {
    return (
      <section className="composer composer-collapsed card" ref={containerRef}>
        <button
          type="button"
          className="composer-collapsed-inner"
          onClick={() => setIsOpen(true)}
          aria-label="Create note"
        >
          <span className="composer-placeholder">Take a note...</span>
          <div className="composer-collapsed-icons">
            <Icon name="check" size={20} />
            <Icon name="brush" size={20} />
            <Icon name="image" size={20} />
          </div>
        </button>
      </section>
    );
  }

  return (
    <section className={`composer card color-${color} is-open`} ref={containerRef}>
      <div className="composer-inner">
        <div className="composer-row">
          <input
            className="composer-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            aria-label="Note title"
          />
          <button
            type="button"
            className={`icon-btn ${pinned ? "is-active" : ""}`}
            onClick={() => setPinned((v) => !v)}
            aria-label={pinned ? "Unpin note" : "Pin note"}
          >
            <Icon name="pin" />
          </button>
        </div>

        <textarea
          className="composer-body"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Take a note..."
          rows={4}
          aria-label="Note content"
        />

        <div className="composer-controls">
          <div className="composer-controls-left">
            <ColorPicker value={color} onChange={setColor} />
            <input
              className="tag-input"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Labels (comma separated)"
              aria-label="Note labels"
            />
            <input
              className="tag-input"
              type="datetime-local"
              value={reminderText}
              onChange={(e) => setReminderText(e.target.value)}
              aria-label="Reminder time"
            />
          </div>

          <div className="composer-controls-right">
            <button className="btn" type="button" onClick={submit}>
              <Icon name="plus" size={18} />
              Create
            </button>
            <button className="btn btn-ghost" type="button" onClick={close}>
              Close
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

