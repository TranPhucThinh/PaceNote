import { useTranslations } from "next-intl";
import { GoalForm } from "@/app/goals/new/GoalForm";
import { Panel } from "@/components/Panel";

export default function NewGoalPanel() {
  const t = useTranslations("newGoal");
  return (
    <Panel label={t("title")}>
      <GoalForm />
    </Panel>
  );
}
