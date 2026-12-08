import { Suspense } from "react";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { Panel } from "@/components/Panel";
import { RunForm } from "@/components/RunForm";
import { findRun, runs } from "@/lib/mock-data";

export const generateStaticParams = () => runs.map((r) => ({ id: r.id }));

export default function EditRunPanel({ params }: PageProps<"/runs/[id]/edit">) {
  const t = useTranslations("form");
  // The drawer opens at once; the form streams in once the run id is known.
  return (
    <Panel label={t("editTitle")}>
      <Suspense>
        <EditForm params={params} />
      </Suspense>
    </Panel>
  );
}

async function EditForm({ params }: Pick<PageProps<"/runs/[id]/edit">, "params">) {
  const run = findRun((await params).id);
  if (!run) notFound();
  return <RunForm run={run} />;
}
