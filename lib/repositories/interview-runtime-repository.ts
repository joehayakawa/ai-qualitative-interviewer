import { runtimeConfig } from "@/lib/env";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import type { RespondentAnswer, SessionEvent, TranscriptEntry } from "@/lib/types";

export async function createInterviewSessionRecord(input: {
  sessionId: string;
  projectId: string;
  respondentName: string;
  mode: "text" | "voice";
  inviteTokenHash: string;
  sessionTokenHash: string;
  guideSnapshot: string;
  personaSnapshot: Record<string, unknown>;
  stimuliSnapshot: unknown[];
  waitingRoomSnapshot: unknown[];
  answers: RespondentAnswer[];
}) {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return;
  }

  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("interview_sessions").insert({
    id: input.sessionId,
    project_id: input.projectId,
    invite_token_hash: input.inviteTokenHash,
    session_token_hash: input.sessionTokenHash,
    respondent_name: input.respondentName,
    mode: input.mode,
    status: "active",
    started_at: new Date().toISOString(),
    guide_snapshot: input.guideSnapshot,
    persona_snapshot: input.personaSnapshot,
    stimuli_snapshot: input.stimuliSnapshot,
    waiting_room_snapshot: input.waitingRoomSnapshot
  });

  if (error) {
    throw error;
  }

  if (input.answers.length) {
    const { error: answersError } = await supabase
      .from("respondent_answers")
      .insert(
        input.answers.map((answer) => ({
          session_id: input.sessionId,
          question_id: answer.questionId,
          question_prompt: answer.questionPrompt,
          answer_text: Array.isArray(answer.value) ? null : answer.value,
          answer_json: Array.isArray(answer.value) ? answer.value : null
        }))
      );

    if (answersError) {
      throw answersError;
    }
  }

  await upsertSessionState(input.sessionId, {
    currentSection: "Warm-up",
    runningSummary: "",
    shownStimulusLabels: []
  });
}

export async function appendTranscriptEntries(
  sessionId: string,
  entries: TranscriptEntry[]
) {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return;
  }

  const supabase = createSupabaseServiceClient();
  const baseSequence = Date.now();
  const { error } = await supabase.from("transcript_entries").insert(
    entries.map((entry, index) => ({
      session_id: sessionId,
      sequence_number: baseSequence + index,
      speaker: entry.speaker,
      transcript_timestamp: entry.timestamp,
      text: entry.text
    }))
  );

  if (error) {
    throw error;
  }
}

export async function appendSessionEvent(sessionId: string, event: SessionEvent) {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return;
  }

  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("session_events").insert({
    session_id: sessionId,
    sequence_number: Date.now(),
    event_type: event.type,
    event_timestamp: event.timestamp,
    note: event.note
  });

  if (error) {
    throw error;
  }
}

export async function upsertSessionState(
  sessionId: string,
  state: {
    currentSection: string;
    runningSummary: string;
    shownStimulusLabels: string[];
  }
) {
  if (!runtimeConfig.hasSupabase || !runtimeConfig.hasSupabaseServiceRole) {
    return;
  }

  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("session_state").upsert({
    session_id: sessionId,
    current_section: state.currentSection,
    running_summary: state.runningSummary,
    shown_stimulus_labels: state.shownStimulusLabels,
    updated_at: new Date().toISOString()
  });

  if (error) {
    throw error;
  }
}
