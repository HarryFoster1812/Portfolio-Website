"use client";
import { useEffect, useState } from "react";
import FeaturedBlogCard from "./featured_blog_card";
import { assignResponsiveSpans, PostWithSpan } from "@/lib/blog-grid-utils";
import { BlogPostMeta } from "@/lib/blog";
import { useTheme } from "@/providers/ThemeContext";

export default function FeaturedPostSection() {
  const { colors } = useTheme();
  const [postsWithSpans, setPostsWithSpans] = useState<PostWithSpan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("/api/blog/featured");
        const data: BlogPostMeta[] = await res.json();
        const withSpans = assignResponsiveSpans(data);
        setPostsWithSpans(withSpans);
      } catch (error) {
        console.error("Failed to fetch featured posts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-32">
        <p
          className="italic text-center animate-pulse mb-3"
          style={{ color: colors.mutedText }}
        >
          Loading featured posts...
        </p>
        <div className="flex space-x-2">
          <span
            className="w-3 h-3 rounded-full animate-bounce delay-75"
            style={{ backgroundColor: colors.primary }}
          ></span>
          <span
            className="w-3 h-3 rounded-full animate-bounce delay-150"
            style={{ backgroundColor: colors.primary }}
          ></span>
          <span
            className="w-3 h-3 rounded-full animate-bounce delay-225"
            style={{ backgroundColor: colors.primary }}
          ></span>
        </div>
      </div>
    );
  }

  if (postsWithSpans.length === 0) return null;

  return (
    <section className="mt-8">
      <h2
        className="text-4xl font-extrabold mb-8 border-b pb-2"
        style={{
          color: colors.foreground,
          borderColor: "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
        }}
      >
        Featured Articles
      </h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 gap-6 max-w-7xl w-full px-4">
          {postsWithSpans.map(({ item }) => (
            <FeaturedBlogCard key={item.filename} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
