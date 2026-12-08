import { useTranslations } from "next-intl";
import { Panel } from "@/components/Panel";
import { RunForm } from "@/components/RunForm";

export default function NewRunPanel() {
  const t = useTranslations("form");
  return (
    <Panel label={t("addTitle")}>
      <RunForm />
    </Panel>
  );
}
