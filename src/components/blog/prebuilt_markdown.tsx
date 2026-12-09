"use client";

import { memo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BlogPostMeta } from "@/lib/blog";
import { useTheme } from "@/providers/ThemeContext";

import "katex/dist/katex.min.css";
import "highlight.js/styles/atom-one-dark.css";

import "@/styles/blog.css";
import "@/styles/terminal-content.css";

type RenderMode = "regular" | "terminal";

interface PrebuiltMarkdownProps {
  html: string;
  meta: BlogPostMeta;
  mode?: RenderMode;
}

const WRAPPER_CLASS: Record<RenderMode, string> = {
  regular: "blog-content",
  terminal: "terminal-content",
};

const PrebuiltMarkdownRenderer = ({
  html,
  meta,
  mode = "regular",
}: PrebuiltMarkdownProps) => {
  const { colors } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  /* ---------- Code copy buttons ---------- */
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.querySelector("button")) return;

      const btn = document.createElement("button");
      btn.textContent = "Copy";
      btn.className =
        "absolute top-2 right-2 p-2 bg-[var(--card)] text-[var(--foreground)] rounded-md text-sm hover:bg-[color-mix(in_srgb,var(--card)_85%,var(--foreground))] transition-colors";

      btn.onclick = async () => {
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 2000);
      };

      pre.appendChild(btn);
    });
  }, [html]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={WRAPPER_CLASS[mode]}
    >
      <header
        className="meta-section mb-12 space-y-6 border-b pb-8"
        style={{
          borderColor: "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
        }}
      >
        {/* Series / Project Row */}
        {(meta.series || meta.project) && (
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest">
            {meta.series && (
              <span
                className="rounded-full border px-3 py-1"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--primary) 40%, transparent)",
                  backgroundColor:
                    "color-mix(in srgb, var(--primary) 10%, transparent)",
                  color: colors.primary,
                }}
              >
                {meta.series.name} · Part {meta.series.part}
              </span>
            )}

            {meta.project && (
              <Link
                href={`/projects/${meta.project.slug}`}
                className="rounded-full border px-3 py-1 hover:bg-[color-mix(in_srgb,var(--secondary)_20%,transparent)] transition-colors"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--secondary) 40%, transparent)",
                  backgroundColor:
                    "color-mix(in srgb, var(--secondary) 10%, transparent)",
                  color: colors.secondary,
                }}
              >
                Project · {meta.project.name}
              </Link>
            )}
          </div>
        )}

        {/* Title */}
        {meta.title && (
          <h1
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: colors.foreground }}
          >
            {meta.title}
          </h1>
        )}

        {/* Description */}
        {meta.description && (
          <p className="max-w-3xl text-lg" style={{ color: colors.mutedText }}>
            {meta.description}
          </p>
        )}

        {/* Meta row */}
        <div
          className="flex flex-wrap items-center gap-6 text-sm"
          style={{ color: colors.mutedText }}
        >
          {meta.date && (
            <span>
              Published{" "}
              <time dateTime={meta.date}>
                {new Date(meta.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
          )}

          {meta.featured && (
            <span className="font-bold text-amber-400">★ Featured</span>
          )}
        </div>

        {/* Tags */}
        {meta.tags && meta.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2.5 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: colors.card,
                  color: colors.foreground,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* HTML content */}
      <div
        ref={containerRef}
        className="p-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </motion.div>
  );
};

export default memo(PrebuiltMarkdownRenderer);
