const THEMES = new Set(["light", "dark"]);

export function getInitialTheme(storageKey) {
  const stored = safeGet(storageKey);
  if (stored && THEMES.has(stored)) return stored;
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

export function toggleTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}

export function applyTheme(theme) {
  const t = THEMES.has(theme) ? theme : "light";
  document.documentElement.dataset.theme = t;
}

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

