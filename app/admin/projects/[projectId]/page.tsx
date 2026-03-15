import { DiscussionGuideEditor } from "@/components/admin/discussion-guide-editor";
import { PersonaConfig } from "@/components/admin/persona-config";
import { ProjectSettingsForm } from "@/components/admin/project-settings-form";
import { StimulusLibrary } from "@/components/admin/stimulus-library";
import { WaitingRoomBuilder } from "@/components/admin/waiting-room-builder";
import { Card } from "@/components/ui/card";
import { getProject } from "@/lib/repositories/project-repository";
import { formatMinutes } from "@/lib/utils";

type ProjectDetailPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectDetailPage({
  params
}: ProjectDetailPageProps) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  return (
    <div className="space-y-6">
      <Card className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
              Project config
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              {project.title}
            </h1>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            {formatMinutes(project.interviewLength)}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <ProjectSettingsForm project={project} />
          <DiscussionGuideEditor initialValue={project.discussionGuide} />
          <StimulusLibrary stimuli={project.stimuli} />
        </div>
        <div className="space-y-6">
          <PersonaConfig value={project.persona} />
          <WaitingRoomBuilder questions={project.waitingRoomQuestions} />
        </div>
      </div>
    </div>
  );
}
