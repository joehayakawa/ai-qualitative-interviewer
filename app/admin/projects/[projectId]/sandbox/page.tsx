import { SandboxPanel } from "@/components/admin/sandbox-panel";
import { Card } from "@/components/ui/card";
import { getProject } from "@/lib/repositories/project-repository";

type SandboxPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function SandboxPage({ params }: SandboxPageProps) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  return (
    <div className="space-y-6">
      <Card className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
          Test mode
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Sandbox for {project.title}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Use this surface to dry-run moderator behavior before opening the
          project to respondents.
        </p>
      </Card>

      <SandboxPanel project={project} />
    </div>
  );
}
