import { NextResponse } from "next/server";

import { demoProject } from "@/lib/demo-data";
import { listProjects } from "@/lib/repositories/project-repository";
import { projectSchema } from "@/lib/validation";

export async function GET() {
  const projects = await listProjects();
  return NextResponse.json({ data: projects });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const result = projectSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid project payload", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  const project = {
    ...demoProject,
    id: crypto.randomUUID(),
    title: result.data.title,
    interviewLength: Number(result.data.interviewLength),
    discussionGuide: result.data.discussionGuide
  };

  return NextResponse.json({ data: project }, { status: 201 });
}
