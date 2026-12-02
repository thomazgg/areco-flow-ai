// File: src/hooks/useGlobalShortcuts.ts

import { shortcuts } from "@/data/settings";
import { useEffect } from "react";

export function useGlobalShortcuts(onToggleSidebar: () => void) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const shortcut = shortcuts.find(
        (item) => item.id === "toggle-sidebar",
      );

      if (!shortcut) return;

      if (event.ctrlKey && event.key.toLowerCase() === "b") {
        event.preventDefault();
        onToggleSidebar();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onToggleSidebar]);
}
