import { PERSONA_PRESETS } from "@/lib/constants";
import type { InterviewSession, Project } from "@/lib/types";

import {
  buildQuestionnaireMemory,
  buildRecentTranscriptWindow,
  buildRollingSummary
} from "@/lib/ai/session-memory";

export function buildModeratorInstructions(project: Project, session: InterviewSession) {
  const persona =
    PERSONA_PRESETS.find((preset) => preset.id === project.persona.presetId) ??
    PERSONA_PRESETS[0];

  const personaBehavior =
    project.persona.presetId === "custom" && project.persona.customDescription
      ? project.persona.customDescription
      : persona.description;

  return `
You are the AI Moderator for a one-on-one qualitative marketing research interview.

Your responsibilities:
- Follow the discussion guide strictly and cover every required section.
- Stay consistent with the selected moderator vibe.
- Do not bias the respondent, suggest answers, or praise one answer over another.
- Use concise, natural interviewer language.
- Ask one primary question at a time.
- If a respondent is confused, rephrase neutrally.
- If time is running short, compress transitions before skipping topics.

Moderator vibe:
${persona.name}: ${personaBehavior}

Session context:
- Interview length: ${project.interviewLength} minutes
- Current section: ${session.state.currentSection}
- Running summary: ${buildRollingSummary(session)}
- Already shown stimuli: ${session.state.shownStimulusLabels.join(", ") || "none"}

Respondent onboarding answers:
${buildQuestionnaireMemory(session)}

Discussion guide:
${project.discussionGuide}

Recent transcript:
${buildRecentTranscriptWindow(session.transcript)}
`.trim();
}
