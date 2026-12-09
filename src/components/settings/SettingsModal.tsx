import React, { useEffect, useRef, useState } from "react";
import { ChromePicker, ColorResult } from "react-color";
import { ThemePreview } from "./ThemePreview";
import {
  useTheme,
  themePresets,
  type ThemeColors,
} from "@/providers/ThemeContext";

interface SettingsModalProps {
  onClose: () => void;
}

type ColorName = keyof ThemeColors;

const colorSettings: {
  key: ColorName;
  label: string;
  description: string;
}[] = [
  {
    key: "background",
    label: "Background",
    description: "Main application background",
  },
  {
    key: "primary",
    label: "Primary",
    description: "Buttons, navigation and accents",
  },
  {
    key: "secondary",
    label: "Secondary",
    description: "Secondary actions and borders",
  },
  {
    key: "foreground",
    label: "Text",
    description: "Main text colour",
  },
  {
    key: "mutedText",
    label: "Muted Text",
    description: "Secondary and supporting text",
  },
  {
    key: "card",
    label: "Card",
    description: "Cards, panels and containers",
  },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { colors, updateColor, resetTheme } = useTheme();

  const [activeColor, setActiveColor] = useState<ColorName | null>(null);

  const [selectedPreset, setSelectedPreset] = useState("Default");

  const pickerRef = useRef<HTMLDivElement>(null);

  const handleColorChange = (colorName: ColorName, color: ColorResult) => {
    updateColor(colorName, color.hex);
    setSelectedPreset("Custom");
  };

  const handlePresetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const presetName = event.target.value;

    if (!presetName) {
      return;
    }

    const preset = themePresets[presetName];

    if (!preset) {
      return;
    }

    resetTheme(preset);
    setSelectedPreset(presetName);
    setActiveColor(null);
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  // Close colour picker when clicking outside it.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setActiveColor(null);
      }
    };

    if (activeColor) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeColor]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-settings-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className="relative flex items-center justify-between border-b px-6 py-4"
          style={{
            borderColor:
              "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
          }}
        >
          <div>
            <h2
              id="theme-settings-title"
              className="text-lg font-semibold text-foreground"
            >
              Theme Settings
            </h2>

            <p className="mt-0.5 text-sm text-muted">
              Customise the colours used throughout your application.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-[color-mix(in_srgb,var(--card)_85%,var(--foreground))] hover:text-foreground focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            aria-label="Close settings"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto">
          <div className="space-y-6 p-6">
            {/* Theme preset */}
            <section>
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-foreground">Theme</h3>

                <p className="text-xs text-muted">
                  Start with a preset or customise the colours below.
                </p>
              </div>

              <select
                value={selectedPreset}
                onChange={handlePresetChange}
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--card)_60%,var(--muted-text))] bg-background px-4 py-3 text-sm text-foreground shadow-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]"
              >
                <option value="Custom">Custom</option>

                {Object.keys(themePresets).map((presetName) => (
                  <option key={presetName} value={presetName}>
                    {presetName}
                  </option>
                ))}
              </select>
            </section>

            {/* Colours */}
            <section>
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-foreground">
                  Colours
                </h3>

                <p className="text-xs text-muted">
                  Click a colour swatch to edit it.
                </p>
              </div>

              <div className="divide-y divide-primary overflow-visible rounded-xl border border-primary">
                {colorSettings.map(({ key, label, description }) => {
                  const isActive = activeColor == key;

                  return (
                    <div
                      key={key}
                      className="relative flex items-center gap-3 px-4 py-3"
                    >
                      {/* Colour swatch + picker */}
                      <div
                        ref={isActive ? pickerRef : undefined}
                        className="relative shrink-0"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveColor(isActive ? null : key)}
                          className="relative h-10 w-10 rounded-lg border border-black/10 shadow-sm transition hover:scale-105 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                          style={{
                            backgroundColor: colors[key],
                          }}
                          aria-label={`Edit ${label} colour`}
                        />

                        {/* Picker */}
                        {isActive && (
                          <div
                            className="absolute bottom-full left-0 z-[100] mb-3"
                            onMouseDown={(event) => {
                              event.stopPropagation();
                            }}
                            onClick={(event) => {
                              event.stopPropagation();
                            }}
                          >
                            {/* Arrow */}
                            <div
                              className="absolute -bottom-2 left-4 h-4 w-4 rotate-45 border-b border-r bg-card"
                              style={{
                                borderColor:
                                  "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
                              }}
                            />

                            <div
                              className="relative rounded-xl border bg-card p-2 shadow-2xl"
                              style={{
                                borderColor:
                                  "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
                              }}
                            >
                              <ChromePicker
                                color={colors[key]}
                                onChange={(color) =>
                                  handleColorChange(key, color)
                                }
                                disableAlpha
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Label */}
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-foreground">
                          {label}
                        </div>

                        <div
                          className="truncate text-xs"
                          style={{ color: colors.mutedText }}
                        >
                          {description}
                        </div>
                      </div>

                      {/* Hex */}
                      <button
                        type="button"
                        onClick={() => {
                          console.log(
                            `Setting ${key} to ${isActive ? "Off" : "On"}`,
                          );

                          setActiveColor(isActive ? null : key);
                        }}
                        className="rounded-md px-2 py-1 font-mono text-xs uppercase text-muted transition hover:bg-[color-mix(in_srgb,var(--card)_85%,var(--foreground))] hover:text-[var(--foreground)]"
                      >
                        {colors[key]}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Preview */}
            <section>
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-foreground">
                  Preview
                </h3>

                <p className="text-xs" style={{ color: colors.mutedText }}>
                  See how your theme looks throughout the application.
                </p>
              </div>

              <ThemePreview colors={colors} />
            </section>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between border-t bg-card px-6 py-4"
          style={{
            borderColor:
              "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
          }}
        >
          <p className="text-xs" style={{ color: colors.mutedText }}>
            Changes are applied instantly.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[var(--background)] px-4 py-2 text-sm font-medium transition hover:bg-[color-mix(in_srgb,var(--background)_85%,var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2"
            style={{ color: colors.foreground }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
