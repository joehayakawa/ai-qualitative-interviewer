import Link from "next/link";

import { Card } from "@/components/ui/card";
import { formatMinutes } from "@/lib/utils";
import type { Project } from "@/lib/types";

type ProjectSummaryCardProps = {
  project: Project;
};

export function ProjectSummaryCard({ project }: ProjectSummaryCardProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {formatMinutes(project.interviewLength)} interview,{" "}
            {project.stimuli.length} stimuli,{" "}
            {project.waitingRoomQuestions.length} onboarding questions
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {project.persona.presetId}
        </span>
      </div>
      <p className="line-clamp-4 text-sm leading-6 text-slate-600">
        {project.discussionGuide}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href={`/admin/projects/${project.id}`}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Configure project
        </Link>
        <Link
          href={`/admin/projects/${project.id}/sandbox`}
          className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Sandbox
        </Link>
        <Link
          href={`/admin/projects/${project.id}/sessions/session-demo-001`}
          className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Transcript review
        </Link>
      </div>
    </Card>
  );
}
