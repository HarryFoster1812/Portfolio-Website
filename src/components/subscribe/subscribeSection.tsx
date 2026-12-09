"use client";

import { useTheme } from "@/providers/ThemeContext";
import SubscribeCard from "./subscribeCard";

interface SubscribeSectionProps {
  variant: "home" | "blog" | "blogList";
}

export const SubscribeSection: React.FC<SubscribeSectionProps> = ({
  variant,
}) => {
  const { colors } = useTheme();

  let heading = "";
  let description = "";
  let surfaceBg = false;

  switch (variant) {
    case "home":
      heading = "Dive Into the Blog & Stay Ahead";
      description =
        "Explore in-depth tutorials, experiments, and insights. Subscribe to never miss the latest updates!";
      surfaceBg = true;
      break;
    case "blog":
      heading = "Enjoyed This Post?";
      description =
        "If this article sparked your curiosity, subscribe and get the newest deep dives straight to your inbox.";
      break;
    case "blogList":
      heading = "Keep Your Learning Flowing";
      description =
        "Receive alerts for newly published posts, tutorials, and experiments. Stay ahead without checking manually.";
      surfaceBg = true;
      break;
  }

  return (
    <section
      className="relative flex items-center justify-center py-20 flex-col"
      style={{
        height: "calc(100vh - 5rem)",
        ...(surfaceBg ? { backgroundColor: colors.background } : {}),
      }}
    >
      <div
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[120%] rounded-full blur-3xl pointer-events-none"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--foreground) 5%, transparent)",
        }}
      ></div>

      <h2
        className="text-3xl md:text-4xl font-extrabold mb-4"
        style={{ color: colors.foreground }}
      >
        {heading}
      </h2>
      <p className="mb-8" style={{ color: colors.foreground }}>
        {description}
      </p>
      <SubscribeCard />
    </section>
  );
};
