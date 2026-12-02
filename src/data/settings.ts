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

export const uiSounds = {
  hover: {
    enabledByDefault: true,
    storageKey: "portfolio-ui-sounds",
    sounds: [
      "/sounds/hover-1.ogg",
      "/sounds/hover-2.ogg",
      "/sounds/hover-3.ogg",
      "/sounds/hover-4.ogg",
      "/sounds/hover-5.ogg",
      "/sounds/hover-6.ogg",
      "/sounds/hover-7.ogg",
      "/sounds/hover-8.ogg",
      "/sounds/hover-9.ogg",
    ],
    volume: 0.15,
  },
  click: {
    sounds: ["/sounds/click-1.ogg", "/sounds/click-2.ogg"],
    volume: 0.15,
  },
} as const;
