import { CreateProjectForm } from "@/components/admin/create-project-form";
import { ProjectSummaryCard } from "@/components/admin/project-summary-card";
import { Card } from "@/components/ui/card";
import { listProjects } from "@/lib/repositories/project-repository";

export default async function ProjectsPage() {
  const projects = await listProjects();

  return (
    <div className="space-y-6">
      <Card className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
          Admin dashboard
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Project configuration
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Manage titles, lengths, discussion guides, stimuli, waiting-room
          questions, moderator vibes, and sandbox testing from one PM-owned
          dashboard.
        </p>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <CreateProjectForm />
        <div className="grid gap-4">
          {projects.map((project) => (
            <ProjectSummaryCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
