// File: src/data/settings.js

export const themes = [
  {
    name: "system",
    label: "Sistema",
    color: "linear-gradient(135deg, #252525 50%, #FFFFFF 50%)",
  },
  { name: "dark", label: "Dark", color: "#252525" },
  { name: "light", label: "Light", color: "#FFFFFF" },
] as const;

export type ThemeName = (typeof themes)[number]["name"];
