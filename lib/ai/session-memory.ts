import type { InterviewSession, TranscriptEntry } from "@/lib/types";

function clip(value: string, maxLength: number) {
  return value.length <= maxLength ? value : `${value.slice(0, maxLength)}...`;
}

export function buildQuestionnaireMemory(session: InterviewSession) {
  return session.questionnaireAnswers
    .map((answer) => {
      const value = Array.isArray(answer.value)
        ? answer.value.join(", ")
        : answer.value;
      return `- ${answer.questionPrompt}: ${value}`;
    })
    .join("\n");
}

export function buildRecentTranscriptWindow(transcript: TranscriptEntry[], turns = 8) {
  return transcript
    .slice(-turns)
    .map((entry) => `${entry.speaker}: ${entry.text}`)
    .join("\n");
}

export function buildRollingSummary(session: InterviewSession) {
  const facts = session.questionnaireAnswers
    .map((answer) => {
      const value = Array.isArray(answer.value)
        ? answer.value.join(", ")
        : answer.value;
      return `${answer.questionPrompt}: ${value}`;
    })
    .join(" | ");

  const latestRespondentTurns = session.transcript
    .filter((entry) => entry.speaker === "Respondent")
    .slice(-3)
    .map((entry) => entry.text)
    .join(" ");

  return clip(`${facts}. Recent signals: ${latestRespondentTurns}`, 700);
}
