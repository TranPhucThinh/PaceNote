import { notFound } from "next/navigation";
import { RunForm } from "@/components/RunForm";
import { findRun, runs } from "@/lib/mock-data";

export const generateStaticParams = () => runs.map((r) => ({ id: r.id }));
// The whole screen depends on the run id, so there is no shared shell worth streaming.
export const instant = false;

export default async function EditRunPage({ params }: PageProps<"/runs/[id]/edit">) {
  const run = findRun((await params).id);
  if (!run) notFound();
  return <RunForm run={run} />;
}
