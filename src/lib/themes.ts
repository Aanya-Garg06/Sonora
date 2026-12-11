import type { ThemePreferences } from "../types/music";

export interface ThemePreset {
  id: string;
  name: string;
  mode: "light" | "dark";
  accentColor: string;
  surfaceTint: string;
  sidebarTint: string;
  cardTint: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "rose-scrapbook",
    name: "Rose Scrapbook",
    mode: "light",
    accentColor: "#B86B77",
    surfaceTint: "#FAF3EE",
    sidebarTint: "#F5ECE6",
    cardTint: "#FFFBF8",
  },
  {
    id: "lavender-mist",
    name: "Lavender Mist",
    mode: "light",
    accentColor: "#7F6A9E",
    surfaceTint: "#F6F3FA",
    sidebarTint: "#EFEAF6",
    cardTint: "#FCF9FF",
  },
  {
    id: "sage-botanical",
    name: "Sage Botanical",
    mode: "light",
    accentColor: "#5C7E6A",
    surfaceTint: "#F2F6F3",
    sidebarTint: "#E9F0EB",
    cardTint: "#FAFCFA",
  },
  {
    id: "sunset-peach",
    name: "Sunset Peach",
    mode: "light",
    accentColor: "#C57056",
    surfaceTint: "#FBF4EF",
    sidebarTint: "#F6EAE2",
    cardTint: "#FFFBF8",
  },
  {
    id: "midnight-velvet",
    name: "Midnight Velvet",
    mode: "dark",
    accentColor: "#D88996",
    surfaceTint: "#171214",
    sidebarTint: "#1F181B",
    cardTint: "#261E22",
  },
  {
    id: "obsidian-indigo",
    name: "Obsidian Indigo",
    mode: "dark",
    accentColor: "#8E96E0",
    surfaceTint: "#11131B",
    sidebarTint: "#171A25",
    cardTint: "#1E2230",
  },
];

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return { r: 184, g: 107, b: 119 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")
  );
}

function mixColors(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r * (1 - weightB) + b.r * weightB,
    a.g * (1 - weightB) + b.g * weightB,
    a.b * (1 - weightB) + b.b * weightB
  );
}

export function applyThemeToDocument(prefs: ThemePreferences): void {
  const root = document.documentElement;
  if (prefs.themeMode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  const preset = THEME_PRESETS.find((p) => p.id === prefs.presetId);
  const accent = prefs.accentColor || "#B86B77";
  const accentHover =
    prefs.themeMode === "dark"
      ? mixColors(accent, "#FFFFFF", 0.14)
      : mixColors(accent, "#000000", 0.16);
  const accentSoft =
    prefs.themeMode === "dark"
      ? mixColors(accent, "#181214", 0.78)
      : mixColors(accent, "#FFFFFF", 0.84);

  let canvas = prefs.surfaceTint;
  let sidebar: string;
  let card: string;

  if (preset && preset.mode === prefs.themeMode && preset.surfaceTint.toLowerCase() === prefs.surfaceTint.toLowerCase()) {
    canvas = preset.surfaceTint;
    sidebar = preset.sidebarTint;
    card = preset.cardTint;
  } else if (prefs.themeMode === "dark") {
    canvas = mixColors(accent, "#141012", 0.92);
    sidebar = mixColors(accent, "#1B1518", 0.89);
    card = mixColors(accent, "#231B1F", 0.87);
  } else {
    canvas = prefs.surfaceTint && prefs.surfaceTint !== "#171214"
      ? prefs.surfaceTint
      : mixColors(accent, "#FAF6F3", 0.94);
    sidebar = mixColors(canvas, "#E9DFD9", 0.35);
    card = mixColors(canvas, "#FFFFFF", 0.72);
  }

  root.style.setProperty("--harmony-accent", accent);
  root.style.setProperty("--harmony-accent-hover", accentHover);
  root.style.setProperty("--harmony-accent-soft", accentSoft);
  root.style.setProperty("--harmony-canvas", canvas);
  root.style.setProperty("--harmony-sidebar", sidebar);
  root.style.setProperty("--harmony-card", card);
}
