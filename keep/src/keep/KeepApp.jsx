import { useEffect, useMemo, useState } from "react";
import { nanoid } from "./utils/nanoid.js";
import { loadJson, saveJson } from "./utils/storage.js";
import { applyTheme, getInitialTheme, toggleTheme } from "./utils/theme.js";
import TopBar from "./components/TopBar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import NoteComposer from "./components/NoteComposer.jsx";
import NotesGrid from "./components/NotesGrid.jsx";
import EmptyState from "./components/EmptyState.jsx";
import FeatureStrip from "./components/FeatureStrip.jsx";

const NOTES_KEY = "keep.clone.notes.v1";
const THEME_KEY = "keep.clone.theme.v1";

function normalizeQuery(q) {
  return (q ?? "").trim().toLowerCase();
}

function matchesNote(note, q) {
  if (!q) return true;
  const hay = [
    note.title ?? "",
    note.content ?? "",
    ...(Array.isArray(note.tags) ? note.tags : []),
  ]
    .join("\n")
    .toLowerCase();
  return hay.includes(q);
}

export default function KeepApp() {
  const [notes, setNotes] = useState(() => loadJson(NOTES_KEY, []));
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => getInitialTheme(THEME_KEY));

  useEffect(() => {
    saveJson(NOTES_KEY, notes);
  }, [notes]);

  useEffect(() => {
    applyTheme(theme);
    saveJson(THEME_KEY, theme);
  }, [theme]);

  const allTags = useMemo(() => {
    const s = new Set();
    for (const n of notes) for (const t of n.tags ?? []) s.add(t);
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const visibleNotes = useMemo(() => {
    const q = normalizeQuery(query);
    const filtered = notes.filter((n) => matchesNote(n, q));
    const tagFiltered = activeTag
      ? filtered.filter((n) => (n.tags ?? []).includes(activeTag))
      : filtered;
    return tagFiltered;
  }, [notes, query, activeTag]);

  function addNote(draft) {
    const now = Date.now();
    const next = {
      id: nanoid(),
      title: draft.title?.trim() ?? "",
      content: draft.content?.trim() ?? "",
      color: draft.color ?? "default",
      pinned: Boolean(draft.pinned),
      tags: Array.isArray(draft.tags) ? draft.tags : [],
      reminderAt: draft.reminderAt ?? null,
      createdAt: now,
      updatedAt: now,
    };
    if (!next.title && !next.content) return;
    setNotes((prev) => [next, ...prev]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function updateNote(id, patch) {
    const now = Date.now();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: now } : n)),
    );
  }

  function togglePin(id) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  }

  function reorderNotes(newOrderIds) {
    setNotes((prev) => {
      const byId = new Map(prev.map((n) => [n.id, n]));
      const ordered = [];
      for (const id of newOrderIds) {
        const found = byId.get(id);
        if (found) {
          ordered.push(found);
          byId.delete(id);
        }
      }
      // append any notes that weren't in the reordered list (e.g. filtered-out)
      for (const n of prev) {
        if (byId.has(n.id)) ordered.push(n);
      }
      return ordered;
    });
  }

  const empty = visibleNotes.length === 0;

  return (
    <div className="app-shell">
      <TopBar
        query={query}
        onQueryChange={setQuery}
        theme={theme}
        onToggleTheme={() => setTheme((t) => toggleTheme(t))}
        onToggleSidebar={() => setIsSidebarOpen((v) => !v)}
      />

      <div className="content-shell">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          tags={allTags}
          activeTag={activeTag}
          onSelectTag={setActiveTag}
        />

        <main className="main">
          <div className="main-inner">
            <NoteComposer onCreate={addNote} />

            <FeatureStrip />

            {empty ? (
              <EmptyState
                query={query}
                activeTag={activeTag}
                onClear={() => {
                  setQuery("");
                  setActiveTag(null);
                }}
              />
            ) : (
              <NotesGrid
                notes={visibleNotes}
                onDelete={deleteNote}
                onUpdate={updateNote}
                onTogglePin={togglePin}
                draggable={query.trim() === "" && !activeTag}
                onReorder={reorderNotes}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
