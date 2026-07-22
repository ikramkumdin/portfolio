// Theme = dark | light, shared between the terminal and the GUI page.
// Both read/write localStorage['ek-theme'] and toggle data-theme on <html>,
// so changing the theme in one place is reflected in the other.

export type ThemeMode = "dark" | "light";
// "dark" = green DevOps (default) · "light" = bright
export const THEME_NAMES: ThemeMode[] = ["dark", "light"];

const KEY = "ek-theme";

function isTheme(v: string | null): v is ThemeMode {
  return v === "dark" || v === "light";
}

export function currentTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    const a = document.documentElement.getAttribute("data-theme");
    if (isTheme(a)) return a;
  }
  return "dark";
}

export function applyTheme(name: string): boolean {
  if (!isTheme(name)) return false;
  if (typeof document === "undefined") return false;
  document.documentElement.setAttribute("data-theme", name);
  try {
    localStorage.setItem(KEY, name);
  } catch {}
  return true;
}

export function toggleTheme(): ThemeMode {
  const i = THEME_NAMES.indexOf(currentTheme());
  const next = THEME_NAMES[(i + 1) % THEME_NAMES.length];
  applyTheme(next);
  return next;
}

export function loadTheme(): void {
  if (typeof document === "undefined") return;
  try {
    const n = localStorage.getItem(KEY);
    if (isTheme(n)) document.documentElement.setAttribute("data-theme", n);
  } catch {}
}
