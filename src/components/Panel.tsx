"use client";

import { createContext, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/** True inside a Panel, so links like BackLink close it instead of navigating. */
export const InPanel = createContext(false);

interface Props {
  label: string;
  children: React.ReactNode;
}

/** Drawer from the right over the current screen (full screen on phones). Closing goes back in history. */
export function Panel({ label, children }: Props) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
    // Keep the screen behind still. Done here, not in CSS: Next keeps closed panels in the page, hidden.
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = "";
    };
  }, [router]);

  return (
    <InPanel value>
      <div aria-hidden="true" onClick={() => router.back()} className="panel-backdrop fixed inset-0 z-20 bg-ink/45" />
      {/* The transform makes the form's fixed ActionBar pin to this drawer instead of the window. */}
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="panel fixed inset-y-0 right-0 z-30 w-full max-w-[480px] bg-page outline-none [transform:translateX(0)]"
      >
        <div className="h-full overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </InPanel>
  );
}
