## Keep Clone (Frontend-only)

A clean, responsive Google Keep-inspired notes app with **localStorage persistence** and a polished UI (masonry grid, expandable composer, light/dark theme).

### Run locally

```bash
cd keep
npm install
npm run dev
```

### What’s implemented (matches your rubric)

- **Base project (Homepage clone)**
  - **Navigation bar**: top bar with menu + search + theme toggle
  - **Create note input**: expandable “Take a note…” composer (title + content)
  - **Masonry-style grid**: responsive CSS columns layout
  - **Add & delete notes**: create, edit (click note), delete
  - **Responsive**: sidebar becomes a drawer on small screens, grid collapses to 2/1 columns

- **Custom feature (without Cursor)**  
  - **Color-coding notes**: pick a color for each note (in composer + per-note palette)

- **Custom features (with Cursor)**
  - **Dark mode**: theme toggle + persistence
  - **Search + label filtering**: search by title/content/labels, filter by label via sidebar

### Data persistence

- Notes are saved to `localStorage` under `keep.clone.notes.v1`.
- Theme is saved to `localStorage` under `keep.clone.theme.v1`.
