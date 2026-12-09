"use client";

import { useState, useEffect } from "react";
import type { Repo } from "@/lib/repos";
import { useTheme } from "@/providers/ThemeContext";
import Filters from "./project_filters";

type SearchResponse = {
  repos: Repo[];
  totalPages: number;
  currentPage: number;
  availableLanguages: string[];
  availableTopics: string[];
};

export default function ProjectsList() {
  const { colors } = useTheme();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [tag, setTag] = useState("");
  const [sortBy, setSortBy] = useState<keyof Repo>("updatedAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [availableLanguages, setAvailableLanguages] = useState<string[]>([]);
  const [availableTopics, setAvailableTopics] = useState<string[]>([]);

  const fetchRepos = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        search,
        language,
        tag,
        sort: sortBy,
        order,
      });
      const res = await fetch(`/api/repos/search?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch repos");
      const data: SearchResponse = await res.json();

      setRepos(data.repos);
      setTotalPages(data.totalPages);
      setAvailableLanguages(data.availableLanguages);
      setAvailableTopics(data.availableTopics);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, [search, language, tag, sortBy, order, page]);

  return (
    <div className="space-y-8">
      <Filters
        search={search}
        setSearch={setSearch}
        language={language}
        setLanguage={setLanguage}
        tag={tag}
        setTag={setTag}
        sortBy={sortBy}
        setSortBy={setSortBy}
        order={order}
        setOrder={setOrder}
        availableLanguages={availableLanguages}
        availableTopics={availableTopics}
      />

      {loading ? (
        <p className="text-center italic" style={{ color: colors.mutedText }}>
          Loading projects...
        </p>
      ) : repos.length === 0 ? (
        <p className="text-center italic" style={{ color: colors.mutedText }}>
          No projects found.
        </p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <li key={repo.name} className="group w-full">
              <a
                href={`/projects/${repo.name}`}
                className="block bg-gradient-to-br border rounded-xl p-6 shadow-lg hover:shadow-[0_10px_15_-3px_color-mix(in_srgb,var(--primary)_20%,transparent)] transition-all duration-300 transform hover:-translate-y-1 overflow-hidden relative"
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom right, color-mix(in srgb, var(--card) 60%, var(--background)), var(--card), var(--background))",
                  borderColor:
                    "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
                  color: colors.foreground,
                }}
              >
                {repo.language && (
                  <span className="absolute top-4 right-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-primary border bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] border-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
                    {repo.language}
                  </span>
                )}

                <h2
                  className="text-xl font-bold mb-2 w-2/3 truncate"
                  style={{ color: colors.foreground }}
                >
                  {repo.name}
                </h2>
                <p
                  className="text-sm mb-4 line-clamp-3 min-h-[3.75rem]"
                  style={{ color: colors.mutedText }}
                >
                  {repo.description ??
                    "A project showcasing my skills and creativity."}
                </p>

                <div
                  className="flex justify-between text-sm italic"
                  style={{ color: colors.mutedText }}
                >
                  <span>
                    Updated: {new Date(repo.updatedAt).toLocaleDateString()}
                  </span>
                  <span>
                    Created: {new Date(repo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="flex justify-center gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 rounded-md disabled:opacity-50"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--card) 85%, var(--foreground))",
            color: colors.foreground,
          }}
        >
          Prev
        </button>
        <span className="px-4 py-2" style={{ color: colors.foreground }}>
          {page} / {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-4 py-2 rounded-md disabled:opacity-50"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--card) 85%, var(--foreground))",
            color: colors.foreground,
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
