import Link from "next/link";
import { useTranslations } from "next-intl";
import { BackLink } from "@/components/BackLink";
import { StreakSetting } from "./StreakSetting";

export default function SettingsPage() {
  const t = useTranslations();
  return (
    <main className="flex flex-col gap-2 px-4 pt-3 pb-6">
      <header className="flex h-11 items-center justify-between">
        <BackLink href="/">{t("settings.back")}</BackLink>
        <h1 className="text-sm font-bold uppercase">{t("settings.title")}</h1>
      </header>

      {/* shortcut: placeholder profile until Google login (step 4) fills in name, email and picture. */}
      <section className="flex items-center gap-3.5 rounded bg-white p-4">
        <div className="flex size-15 flex-none items-center justify-center rounded bg-aqua-tint text-[11px] text-aqua-deep">
          {t("settings.photo")}
        </div>
        <div className="flex min-w-0 flex-col gap-[3px]">
          <span className="text-sm font-bold">{t("settings.namePlaceholder")}</span>
          <span className="text-[11px] text-muted">{t("settings.emailPlaceholder")}</span>
        </div>
      </section>

      <StreakSetting />

      <section className="rounded bg-white px-4 py-1">
        {/* shortcut: CSV export arrives in step 12. */}
        <button type="button" className="flex w-full cursor-pointer items-center gap-3 py-3 text-left">
          <span className="flex size-10 flex-none items-center justify-center rounded bg-aqua">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[13px] font-bold">{t("settings.export")}</span>
            <span className="text-[11px] text-muted">{t("settings.exportHelp")}</span>
          </span>
        </button>
        <div className="flex items-center gap-3 border-t border-dashed border-dash py-3">
          <span className="flex size-10 flex-none items-center justify-center rounded bg-chip">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" />
              <path d="M11 18h2" />
            </svg>
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[13px] font-bold">{t("settings.install")}</span>
            <span className="text-[11px] leading-snug text-muted">{t("settings.installHelp")}</span>
          </span>
        </div>
      </section>

      <Link
        href="/login"
        className="flex h-13 items-center justify-center rounded border border-danger-line bg-white text-sm font-bold text-danger"
      >
        {t("settings.logout")}
      </Link>
      <p className="mt-1 text-center font-pixel text-[11px] text-muted">{t("settings.footer")}</p>
    </main>
  );
}
