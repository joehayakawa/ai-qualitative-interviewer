import { demoProject } from "@/lib/demo-data";
import { runtimeConfig } from "@/lib/env";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import type { Project } from "@/lib/types";

export async function listProjects(): Promise<Project[]> {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return [demoProject];
  }

  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase.from("projects").select("*").order("created_at");

  if (error) {
    throw error;
  }

  if (!data?.length) {
    return [demoProject];
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    interviewLength: row.interview_length_minutes,
    discussionGuide: "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    persona: {
      presetId: "facilitator"
    },
    stimuli: [],
    waitingRoomQuestions: []
  }));
}

export async function getProject(projectId: string): Promise<Project> {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return demoProject;
  }

  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("projects")
    .select(
      `
        *,
        discussion_guides(content),
        project_personas(preset_id, custom_description),
        stimuli(*),
        waiting_room_questions(*, waiting_room_options(*))
      `
    )
    .eq("id", projectId)
    .single();

  if (error || !data) {
    return demoProject;
  }

  return {
    id: data.id,
    title: data.title,
    interviewLength: data.interview_length_minutes,
    discussionGuide: data.discussion_guides?.content ?? demoProject.discussionGuide,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    persona: {
      presetId: data.project_personas?.preset_id ?? "facilitator",
      customDescription: data.project_personas?.custom_description ?? undefined
    },
    stimuli: (data.stimuli ?? []).map((stimulus: Record<string, unknown>) => ({
      id: String(stimulus.id),
      projectId: data.id,
      label: String(stimulus.label),
      type: stimulus.stimulus_type === "video" ? "video" : "image",
      fileName: String(stimulus.file_name),
      storagePath: String(stimulus.storage_path),
      durationSeconds:
        typeof stimulus.duration_seconds === "number"
          ? stimulus.duration_seconds
          : null,
      sortOrder:
        typeof stimulus.sort_order === "number" ? stimulus.sort_order : 0,
      description:
        typeof stimulus.description === "string"
          ? stimulus.description
          : undefined
    })),
    waitingRoomQuestions: (data.waiting_room_questions ?? []).map(
      (question: Record<string, unknown>) => ({
        id: String(question.id),
        prompt: String(question.prompt),
        type:
          question.question_type === "multiple"
            ? "multiple"
            : question.question_type === "open"
              ? "open"
              : "single",
        required: Boolean(question.is_required),
        options: Array.isArray(question.waiting_room_options)
          ? question.waiting_room_options.map((option: Record<string, unknown>) =>
              String(option.label)
            )
          : undefined
      })
    )
  };
}
