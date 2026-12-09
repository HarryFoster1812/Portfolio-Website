import FeaturedPostSection from "@/components/blog/featured_posts";
import AllPostsSection from "@/components/blog/all_posts";
import { SubscribeSection } from "@/components/subscribe/subscribeSection";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles by Harry Foster on software engineering, web development, React, Next.js, and TypeScript.",
};

export default function Blog() {
  return (
    <div className="w-full mx-auto p-8 space-y-8 rounded-lg shadow-lg">
      <div
        className="flex-1 py-20 lg:py-28 text-center"
        style={{
          background:
            "radial-gradient(circle at 50% 10%, rgba(0, 228, 255, 0.05) 0%, transparent 40%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h1
            className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-tight"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            The Cache Hit: Engineering{" "}
            <span className="text-transparent bg-gradient-to-r from-primary-300 via-primary-500 to-primary-700 bg-clip-text sm:inline">
              Deep Dives
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Exploring how complex systems work, from fundamental principles to
            real-world applications. A public log of my technical journey.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-16">
        {/* Featured Section with Randomized Grid */}
        <FeaturedPostSection />

        {/* Separator */}
        <div className="border-t border-[color:color-mix(in_srgb,var(--card)_60%,var(--muted-text))] mx-4 md:mx-0"></div>

        {/* All Posts Section with Search, Filter, and Pagination */}
        <AllPostsSection />

        <div className="border-t border-[color:color-mix(in_srgb,var(--card)_60%,var(--muted-text))] mx-4 md:mx-0"></div>

        <SubscribeSection variant="blogList" />
      </div>
    </div>
  );
}
