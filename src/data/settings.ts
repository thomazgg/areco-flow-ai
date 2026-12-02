// File: src/data/settings.js

export const themes = [
  {
    name: "system",
    label: "Sistema",
    color: "linear-gradient(135deg, #252525 50%, #FFFFFF 50%)",
  },
  { name: "dark", label: "Dark", color: "#252525" },
  { name: "light", label: "Light", color: "#FFFFFF" },
];

export const shortcuts = [
  {
    id: "toggle-sidebar",
    label: "Alternar barra lateral",
    keys: ["Control", "b"],
    display: "Ctrl + B",
  },
];

export type ThemeName = (typeof themes)[number]["name"];
