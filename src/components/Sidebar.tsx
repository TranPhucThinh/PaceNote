"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { navHrefs, navIcons, type Tab } from "@/components/BottomNav";
import { Logo } from "@/components/Logo";

const TABS: Tab[] = ["home", "runs", "stats", "goals"];
/** Routes that open as a panel (see app/@panel). */
const PANEL_PATHS = /^\/(runs\/new|runs\/[^/]+\/edit|goals\/new|settings)$/;
const item = "flex h-11 items-center gap-3 rounded px-3.5 text-[13px]";

/** Left menu on wide screens; phones use BottomNav instead. */
export function Sidebar() {
  const t = useTranslations();
  const path = usePathname();
  // While a panel is open the URL is the panel's; keep highlighting the screen underneath.
  const [base, setBase] = useState(path);
  if (!PANEL_PATHS.test(path) && path !== base) setBase(path);
  if (path === "/login") return null;
  const active = TABS.find((id) => (id === "home" ? base === "/" : base.startsWith(navHrefs[id])));

  return (
    <nav aria-label={t("nav.label")} className="sticky top-4 hidden w-[220px] flex-none flex-col gap-1 rounded bg-white p-4 lg:flex">
      <div className="mb-2 flex h-11 items-center gap-2.5">
        <Logo size={22} />
        <span className="font-pixel text-lg font-bold">{t("common.brand")}</span>
      </div>
      <Link href="/runs/new" className="mb-2 flex h-12 items-center gap-2.5 rounded bg-aqua px-3.5 text-[13px] font-bold">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        {t("nav.addLabel")}
      </Link>
      {TABS.map((id) => {
        const on = id === active;
        return (
          <Link key={id} href={navHrefs[id]} aria-current={on ? "page" : undefined} className={`${item} ${on ? "bg-ink font-bold text-white" : ""}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={on ? "#fff" : "#111"} strokeWidth="2" aria-hidden="true">
              {navIcons[id]}
            </svg>
            <span className="block first-letter:uppercase">{t(`nav.${id}`)}</span>
          </Link>
        );
      })}
      <div className="perf mt-4 mb-2" />
      <Link href="/settings" className={item}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
          <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
          <rect x="14" y="5" width="4" height="4" />
          <rect x="6" y="15" width="4" height="4" />
        </svg>
        {t("common.settings")}
      </Link>
    </nav>
  );
}
