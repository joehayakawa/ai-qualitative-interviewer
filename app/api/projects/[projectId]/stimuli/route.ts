import { NextResponse } from "next/server";

import { demoProject } from "@/lib/demo-data";
import { runtimeConfig } from "@/lib/env";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { stimulusSchema } from "@/lib/validation";

type StimulusRouteContext = {
  params: Promise<{
    projectId: string;
  }>;
};

export async function GET(_: Request, context: StimulusRouteContext) {
  const { projectId } = await context.params;

  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return NextResponse.json({
      data: demoProject.stimuli.filter((stimulus) => stimulus.projectId === projectId)
    });
  }

  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("stimuli")
    .select("*")
    .eq("project_id", projectId)
    .order("sort_order");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const result = stimulusSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid stimuli payload", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({
    data: result.data,
    message:
      "Stimuli validated. In production, upload to Supabase private storage and persist metadata."
  });
}
