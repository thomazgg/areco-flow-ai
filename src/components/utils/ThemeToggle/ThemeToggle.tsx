// File: src/components/utils/ThemeToggle/ThemeToggle.tsx

import { Button } from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import { themes } from "@/data/settings";
import {
    applyTheme,
    getThemePreference,
    setThemePreference,
} from "@/lib/theme";
import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import React, { useEffect, useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  const handleThemeChange = () => callback();

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleSystemChange = () => {
    if (getThemePreference() === "system") {
      applyTheme("system");
    }
  };

  window.addEventListener("themechange", handleThemeChange);
  mediaQuery.addEventListener("change", handleSystemChange);

  return () => {
    window.removeEventListener("themechange", handleThemeChange);
    mediaQuery.removeEventListener("change", handleSystemChange);
  };
};

const getSnapshot = () => getThemePreference();

const getServerSnapshot = () => "system";

const ThemeToggle = () => {
  const selectedTheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // APPLY INITIAL THEME
  useEffect(() => {
    applyTheme(getThemePreference());
  }, []);

  // SELECT THEME
  const handleThemeSelect = (theme: string, close: () => void) => {
    setThemePreference(theme);
    close();
  };

  // THEME ICONS
  const icons: Record<string, React.ReactNode> = {
    system: <Monitor size={18} />,
    dark: <Moon size={18} />,
    light: <Sun size={18} />,
  };

  return (
    <Dropdown
      contentClassName="right-0 top-full mb-2 w-44 p-2"
      renderTrigger={({ isOpen, toggle, contentId }) => (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-controls={contentId}
          aria-label="Selecionar tema"
        >
          <Palette size={20} />
        </Button>
      )}
    >
      {({ close }) => (
        <div className="flex flex-col gap-1">
          {themes.map((theme) => (
            <button
              key={theme.name}
              type="button"
              onClick={() => handleThemeSelect(theme.name, close)}
              className="
                flex w-full items-center justify-between
                rounded-full px-3 py-2.5
                text-sm font-medium
                transition-colors hover:bg-gray-600
              "
            >
              <span className="flex items-center gap-3">
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center"
                  style={{ color: "var(--base-text)" }}
                >
                  {icons[theme.name] || (
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: theme.color }}
                    />
                  )}
                </span>

                {theme.label}
              </span>

              {selectedTheme === theme.name && <Check size={18} />}
            </button>
          ))}
        </div>
      )}
    </Dropdown>
  );
};

export default ThemeToggle;
