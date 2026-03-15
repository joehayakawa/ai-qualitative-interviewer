import { demoSession } from "@/lib/demo-data";
import { runtimeConfig } from "@/lib/env";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import type { InterviewSession } from "@/lib/types";

export async function getInterviewSession(sessionId: string): Promise<InterviewSession> {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return demoSession;
  }

  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("interview_sessions")
    .select(
      `
        *,
        respondent_answers(*),
        session_state(*),
        transcript_entries(*),
        session_events(*)
      `
    )
    .eq("id", sessionId)
    .single();

  if (error || !data) {
    return demoSession;
  }

  return {
    id: data.id,
    projectId: data.project_id,
    respondentName: data.respondent_name ?? "Respondent",
    mode: data.mode ?? "text",
    createdAt: data.created_at,
    questionnaireAnswers: (data.respondent_answers ?? []).map(
      (answer: Record<string, unknown>) => ({
        questionId: String(answer.question_id ?? ""),
        questionPrompt: String(answer.question_prompt),
        value:
          typeof answer.answer_text === "string"
            ? answer.answer_text
            : (answer.answer_json as string[])
      })
    ),
    transcript: (data.transcript_entries ?? []).map((entry: Record<string, unknown>) => ({
      id: String(entry.id),
      timestamp: String(entry.transcript_timestamp),
      speaker: entry.speaker === "Respondent" ? "Respondent" : "Moderator",
      text: String(entry.text)
    })),
    events: (data.session_events ?? []).map((event: Record<string, unknown>) => ({
      id: String(event.id),
      timestamp: String(event.event_timestamp),
      type: event.event_type === "stimulus_displayed" ? "stimulus_displayed" : "system_note",
      note: String(event.note)
    })),
    state: {
      runningSummary: data.session_state?.running_summary ?? "",
      currentSection: data.session_state?.current_section ?? "Introduction",
      shownStimulusLabels: data.session_state?.shown_stimulus_labels ?? []
    }
  };
}
