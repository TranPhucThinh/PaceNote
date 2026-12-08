import Link from "next/link";
import { useTranslations } from "next-intl";

export type Tab = "home" | "runs" | "stats" | "goals";

interface Props {
  active: Tab;
}

export const navIcons: Record<Tab, React.ReactNode> = {
  home: <path d="M4 10.5 12 4l8 6.5V20h-5v-5H9v5H4z" strokeLinejoin="round" />,
  runs: <><rect x="4" y="5" width="16" height="15" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  stats: <path d="M5 20V13M10 20V6M15 20v-9M20 20V4" />,
  goals: <path d="M5 21V4M5 4h12l-2 4 2 4H5" />,
};
export const navHrefs: Record<Tab, string> = { home: "/", runs: "/runs", stats: "/stats", goals: "/goals" };

export function BottomNav({ active }: Props) {
  const t = useTranslations("nav");
  const tab = (id: Tab) => {
    const on = id === active;
    return (
      <Link
        href={navHrefs[id]}
        aria-current={on ? "page" : undefined}
        className={`flex w-15 flex-col items-center gap-1 text-[10px] ${on ? "font-bold text-ink" : "text-muted"}`}
      >
        <span className={`flex size-11 items-center justify-center rounded-full ${on ? "bg-ink" : "bg-chip"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on ? "#fff" : "#111"} strokeWidth="2" aria-hidden="true">
            {navIcons[id]}
          </svg>
        </span>
        {t(id)}
      </Link>
    );
  };
  return (
    <nav
      aria-label={t("label")}
      className="fixed inset-x-0 bottom-0 mx-auto flex h-21 max-w-[430px] items-start justify-around bg-white px-3 pt-2.5 lg:hidden"
    >
      {tab("home")}
      {tab("runs")}
      <Link href="/runs/new" aria-label={t("addLabel")} className="flex w-15 flex-col items-center gap-1 text-[10px] font-bold">
        <span className="flex size-11 items-center justify-center rounded bg-aqua">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        {t("add")}
      </Link>
      {tab("stats")}
      {tab("goals")}
    </nav>
  );
}
