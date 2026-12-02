// File: src/lib/theme.ts

export const STORAGE_KEY = "portfolio-theme";

export const getThemePreference = (): string => {
  return localStorage.getItem(STORAGE_KEY) || "system";
};

export const applyTheme = (preference: string): void => {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const activeTheme =
    preference === "system"
      ? mediaQuery.matches
        ? "dark"
        : "light"
      : preference;

  document.documentElement.setAttribute("data-theme", activeTheme);

  document.documentElement.style.colorScheme =
    activeTheme === "light" ? "light" : "dark";

  window.dispatchEvent(new Event("themechange"));
};

export const setThemePreference = (preference: string): void => {
  localStorage.setItem(STORAGE_KEY, preference);
  applyTheme(preference);
};