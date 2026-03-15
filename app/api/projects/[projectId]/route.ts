import { NextResponse } from "next/server";

import { getProject } from "@/lib/repositories/project-repository";
import { projectSchema } from "@/lib/validation";

type ProjectRouteContext = {
  params: Promise<{
    projectId: string;
  }>;
};

export async function GET(_: Request, context: ProjectRouteContext) {
  const { projectId } = await context.params;
  const project = await getProject(projectId);
  return NextResponse.json({ data: project });
}

export async function PATCH(request: Request, context: ProjectRouteContext) {
  const { projectId } = await context.params;
  const payload = await request.json();
  const result = projectSchema.partial().safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid project patch", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  const project = await getProject(projectId);
  return NextResponse.json({
    data: {
      ...project,
      ...result.data,
      interviewLength: result.data.interviewLength
        ? Number(result.data.interviewLength)
        : project.interviewLength
    }
  });
}
