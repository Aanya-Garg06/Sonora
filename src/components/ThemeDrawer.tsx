import React from "react";
import { Check, Moon, Palette, Sun, X } from "lucide-react";
import { THEME_PRESETS } from "../lib/themes";
import type { ThemePreferences } from "../types/music";

interface ThemeDrawerProps {
  isOpen: boolean;
  prefs: ThemePreferences;
  onClose: () => void;
  onChangePrefs: (next: ThemePreferences) => void;
}

export const ThemeDrawer: React.FC<ThemeDrawerProps> = ({
  isOpen,
  prefs,
  onClose,
  onChangePrefs,
}) => {
  if (!isOpen) return null;

  const handleModeToggle = (mode: "light" | "dark") => {
    const nextSurface =
      mode === "dark"
        ? "#171214"
        : prefs.surfaceTint === "#171214" || prefs.surfaceTint === "#11131B"
        ? "#FAF3EE"
        : prefs.surfaceTint;
    onChangePrefs({
      ...prefs,
      themeMode: mode,
      surfaceTint: nextSurface,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-drawer-title"
    >
      <div
        className="flex h-full w-full max-w-sm flex-col border-l p-6 shadow-2xl"
        style={{
          backgroundColor: "var(--harmony-card)",
          borderColor: "var(--harmony-border)",
          color: "var(--harmony-text)",
        }}
      >
        <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--harmony-border)" }}>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5" style={{ color: "var(--harmony-accent)" }} />
            <h2 id="theme-drawer-title" className="font-display text-lg font-semibold">
              Theme &amp; Color Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close theme customizer"
            className="rounded-lg p-1.5 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex-1 space-y-6 overflow-y-auto pr-1">
          {/* Light / Dark Mode Switch */}
          <div>
            <div className="mb-2.5 text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
              Appearance Mode
            </div>
            <div
              className="grid grid-cols-2 gap-2 rounded-xl p-1"
              style={{ backgroundColor: "var(--harmony-sidebar)" }}
            >
              <button
                type="button"
                onClick={() => handleModeToggle("light")}
                className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors"
                style={
                  prefs.themeMode === "light"
                    ? { backgroundColor: "var(--harmony-card)", color: "var(--harmony-text)" }
                    : { color: "var(--harmony-muted)" }
                }
              >
                <Sun className="h-4 w-4" />
                <span>Light Mode</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeToggle("dark")}
                className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors"
                style={
                  prefs.themeMode === "dark"
                    ? { backgroundColor: "var(--harmony-card)", color: "var(--harmony-text)" }
                    : { color: "var(--harmony-muted)" }
                }
              >
                <Moon className="h-4 w-4" />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          {/* Curated Presets */}
          <div>
            <div className="mb-2.5 text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
              Curated Sonora Palettes
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {THEME_PRESETS.map((preset) => {
                const active = prefs.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      onChangePrefs({
                        ...prefs,
                        presetId: preset.id,
                        themeMode: preset.mode,
                        accentColor: preset.accentColor,
                        surfaceTint: preset.surfaceTint,
                      })
                    }
                    className="flex items-center justify-between rounded-xl border p-3 text-left transition-transform hover:scale-[1.01]"
                    style={{
                      borderColor: active ? preset.accentColor : "var(--harmony-border)",
                      backgroundColor: preset.surfaceTint,
                      color: preset.mode === "dark" ? "#F6ECEE" : "#352427",
                    }}
                  >
                    <div>
                      <div className="text-xs font-semibold">{preset.name}</div>
                      <div className="mt-0.5 text-[11px] opacity-70">
                        {preset.mode === "dark" ? "Dark" : "Light"}
                      </div>
                    </div>
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full"
                      style={{ backgroundColor: preset.accentColor }}
                    >
                      {active && <Check className="h-3 w-3 text-white" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Color Picker */}
          <div className="space-y-4">
            <div className="text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
              Custom Color Picker
            </div>

            <div
              className="flex items-center justify-between rounded-xl border p-3.5"
              style={{ borderColor: "var(--harmony-border)", backgroundColor: "var(--harmony-canvas)" }}
            >
              <div>
                <div className="text-sm font-medium">Primary Accent Color</div>
                <div className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                  {prefs.accentColor.toUpperCase()}
                </div>
              </div>
              <input
                type="color"
                aria-label="Pick accent color"
                value={prefs.accentColor}
                onChange={(e) =>
                  onChangePrefs({
                    ...prefs,
                    presetId: "custom",
                    accentColor: e.target.value,
                  })
                }
                className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent p-0"
              />
            </div>

            <div
              className="flex items-center justify-between rounded-xl border p-3.5"
              style={{ borderColor: "var(--harmony-border)", backgroundColor: "var(--harmony-canvas)" }}
            >
              <div>
                <div className="text-sm font-medium">Background Canvas Tint</div>
                <div className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                  {prefs.surfaceTint.toUpperCase()}
                </div>
              </div>
              <input
                type="color"
                aria-label="Pick background canvas tint"
                value={prefs.surfaceTint}
                onChange={(e) =>
                  onChangePrefs({
                    ...prefs,
                    presetId: "custom",
                    surfaceTint: e.target.value,
                  })
                }
                className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent p-0"
              />
            </div>
          </div>

          {/* Quick Color Swatches */}
          <div>
            <div className="mb-2 text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
              Quick Accent Swatches
            </div>
            <div className="flex flex-wrap gap-2.5">
              {["#B86B77", "#C86D51", "#7F6A9E", "#5C7E6A", "#4F759B", "#B5835A", "#D88996"].map(
                (hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select accent color ${hex}`}
                    onClick={() =>
                      onChangePrefs({ ...prefs, presetId: "custom", accentColor: hex })
                    }
                    className="h-8 w-8 rounded-full border-2 transition-transform hover:scale-110"
                    style={{
                      backgroundColor: hex,
                      borderColor:
                        prefs.accentColor.toLowerCase() === hex.toLowerCase()
                          ? "var(--harmony-text)"
                          : "transparent",
                    }}
                  />
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 border-t pt-4 text-xs" style={{ borderColor: "var(--harmony-border)", color: "var(--harmony-muted)" }}>
          All theme &amp; color preferences are saved automatically.
        </div>
      </div>
    </div>
  );
};
