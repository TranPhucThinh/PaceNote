import { useTranslations } from "next-intl";
import SettingsPage from "@/app/settings/page";
import { Panel } from "@/components/Panel";

export default function SettingsPanel() {
  const t = useTranslations("settings");
  return (
    <Panel label={t("title")}>
      <SettingsPage />
    </Panel>
  );
}
