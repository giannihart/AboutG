"use client";

import { backToTop } from "@/data/content";

export function BackToTop() {
  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }}
    >
      {backToTop.label}
    </button>
  );
}
