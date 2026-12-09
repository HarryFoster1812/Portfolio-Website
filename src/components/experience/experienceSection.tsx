"use client";

import { useTheme } from "@/providers/ThemeContext";

export const ExperienceSection = () => {
  const { colors } = useTheme();

  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <h2
            className="text-4xl font-bold tracking-tight text-center md:text-5xl"
            style={{ color: colors.foreground }}
          >
            My experience
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-[7px] top-2 hidden h-[calc(100%-8px)] w-px md:block"
            style={{ backgroundColor: colors.card }}
          />

          <div className="relative grid gap-8 md:grid-cols-[24px_1fr]">
            <div className="relative hidden md:block">
              <div
                className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2"
                style={{
                  borderColor: colors.primary,
                  backgroundColor: colors.background,
                }}
              />
            </div>

            <div
              className="border-b pb-12"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
              }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="mb-2 text-sm" style={{ color: colors.primary }}>
                    Matillion
                  </p>

                  <h3
                    className="text-2xl font-semibold tracking-tight"
                    style={{ color: colors.foreground }}
                  >
                    Placement Software Engineer
                  </h3>
                </div>

                <p
                  className="text-sm sm:pt-1"
                  style={{ color: colors.mutedText }}
                >
                  July 2026 — August 2027
                </p>
              </div>

              <div className="mt-7 max-w-3xl">
                <p
                  className="text-base leading-7"
                  style={{ color: colors.mutedText }}
                >
                  Working alongside a professional engineering team to build,
                  maintain, and improve production software.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "Software Engineering",
                  "Production Systems",
                  "Agile",
                  "Collaboration",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="border px-3 py-1.5 text-xs"
                    style={{
                      borderColor:
                        "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
                      color: colors.mutedText,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
