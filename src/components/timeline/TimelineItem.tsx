"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/providers/ThemeContext";

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  company?: string;
  isLeft: boolean;
  isExpanded: boolean;
  onClick: () => void;
}

export const TimelineItem = ({
  year,
  title,
  description,
  company,
  isLeft,
  isExpanded,
  onClick,
}: TimelineItemProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      className="relative grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[1fr_40px_1fr] sm:gap-0"
    >
      {/* Left content */}
      <div
        className={`hidden sm:block ${
          isLeft ? "pr-12 text-right" : "pointer-events-none"
        }`}
      >
        {isLeft && (
          <TimelineContent
            year={year}
            title={title}
            company={company}
            description={description}
            isExpanded={isExpanded}
            onClick={onClick}
          />
        )}
      </div>

      {/* Timeline node */}
      <div className="relative flex justify-center"></div>

      {/* Right content */}
      <div
        className={`hidden sm:block ${
          !isLeft ? "pl-12" : "pointer-events-none"
        }`}
      >
        {!isLeft && (
          <TimelineContent
            year={year}
            title={title}
            company={company}
            description={description}
            isExpanded={isExpanded}
            onClick={onClick}
          />
        )}
      </div>

      {/* Mobile content */}
      <div className="sm:hidden">
        <TimelineContent
          year={year}
          title={title}
          company={company}
          description={description}
          isExpanded={isExpanded}
          onClick={onClick}
        />
      </div>
    </motion.div>
  );
};

interface TimelineContentProps {
  year: string;
  title: string;
  description: string;
  company?: string;
  isExpanded: boolean;
  onClick: () => void;
}

const TimelineContent = ({
  year,
  title,
  description,
  company,
  isExpanded,
  onClick,
}: TimelineContentProps) => {
  const { colors } = useTheme();

  return (
    <button onClick={onClick} className="group w-full text-left">
      <div
        className={`rounded-2xl border p-5 transition-all duration-300 ${
          isExpanded
            ? "border-[color:color-mix(in_srgb,var(--primary)_30%,transparent)] bg-[color-mix(in_srgb,var(--primary)_4%,transparent)] shadow-[0_10px_40px_color-mix(in_srgb,var(--primary)_8%,transparent)]"
            : "border-[color:color-mix(in_srgb,var(--card)_60%,var(--muted-text))] bg-[color-mix(in_srgb,var(--foreground)_2.5%,transparent)] hover:border-[color:color-mix(in_srgb,var(--card)_85%,var(--foreground))] hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]"
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <span
            className="text-xs font-bold uppercase tracking-[0.2em]"
            style={{ color: colors.primary }}
          >
            {year}
          </span>

          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
              isExpanded ? "rotate-180 text-primary-500" : ""
            }`}
          />
        </div>

        <h3 className="text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary-300">
          {title}
        </h3>

        {company && (
          <p
            className="mt-1 text-sm font-semibold"
            style={{ color: colors.primary }}
          >
            {company}
          </p>
        )}

        <div
          className={`grid transition-all duration-300 ${
            isExpanded ? "mt-4 grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <p
              className="border-t pt-4 text-sm leading-7"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
                color: colors.mutedText,
              }}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
};
