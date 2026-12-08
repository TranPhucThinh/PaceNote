import { useTranslations } from "next-intl";
import { BottomNav } from "@/components/BottomNav";
import { TODAY } from "@/lib/mock-data";
import { RunLog } from "./RunLog";

export default function LogPage() {
  const t = useTranslations("log");
  const [year, month] = TODAY.split("-");
  return (
    <>
      <main className="flex flex-col gap-2 px-4 pt-3 pb-25">
        <header className="flex h-11 items-center justify-between">
          <h1 className="text-sm font-bold uppercase">{t("title")}</h1>
          {/* shortcut: month is fixed to the current one; month picker comes with real data (step 6). */}
          <span className="flex h-9 items-center gap-2 rounded bg-white px-3 text-[13px]">{t("month", { month, year })}</span>
        </header>
        <RunLog />
      </main>
      <BottomNav active="runs" />
    </>
  );
}
