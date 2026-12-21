"use client";

import { useId, useState, type ReactNode } from "react";
import { pastWorkToggle } from "@/data/content";

export function PastWorkToggle({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className={expanded ? "past-work is-open" : "past-work"}>
      <div
        id={panelId}
        className={expanded ? "past-work-panel is-open" : "past-work-panel"}
        inert={!expanded}
      >
        <div className="past-work-entries">{children}</div>
      </div>
      <button
        type="button"
        className="past-work-toggle"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? pastWorkToggle.expanded : pastWorkToggle.collapsed}
      </button>
    </div>
  );
}
