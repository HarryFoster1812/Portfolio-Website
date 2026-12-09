"use client";

import Image from "next/image";
import { useTheme } from "@/providers/ThemeContext";

export default function Post({
  image,
  title,
  description,
  tags,
}: {
  image: string;
  title: string;
  description: string;
  tags: string[];
}) {
  const { colors } = useTheme();
  console.log(image);
  return (
    <>
      <li className="relative flex flex-col sm:flex-row xl:flex-col items-start">
        <div className="order-1 sm:ml-6 xl:ml-0">
          <h3
            className="mb-1 font-semibold"
            style={{ color: colors.foreground }}
          >
            <span
              className="mb-1 block text-sm leading-6"
              style={{ color: colors.primary }}
            >{`${tags}`}</span>
            {`${title}`}
          </h3>
          <div
            className="prose prose-slate prose-sm"
            style={{ color: colors.mutedText }}
          >
            <p>{`${description}`}</p>
          </div>
          <a
            className="group inline-flex items-center h-9 rounded-full text-sm font-semibold whitespace-nowrap px-3 focus:outline-none focus:ring-2 bg-[var(--card)] text-[var(--muted-text)] hover:bg-[color-mix(in_srgb,var(--card)_85%,var(--foreground))] hover:text-[var(--foreground)] focus:ring-[var(--muted-text)] mt-6"
            href=""
          >
            Learnmore
            <span className="sr-only">
              , Completely unstyled, fully accessible UI components
            </span>
            <svg
              className="overflow-visible ml-3 text-[var(--foreground)] group-hover:text-[var(--muted-text)]"
              width="3"
              height="6"
              viewBox="0 0 3 6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M0 0L3 3L0 6"></path>
            </svg>
          </a>
        </div>
        <Image
          src="https://tailwindcss.com/_next/static/media/headlessui@75.c1d50bc1.jpg"
          alt=""
          className="mb-6 shadow-md rounded-lg w-full sm:w-[17rem] sm:mb-0 xl:mb-6 xl:w-full"
          style={{ backgroundColor: colors.card }}
          width="1216"
          height="640"
        />
      </li>
    </>
  );
}
