import type { Stimulus, TranscriptEntry } from "@/lib/types";

import { parseDiscussionGuide } from "@/lib/ai/discussion-guide-parser";

type StimulusDecisionInput = {
  discussionGuide: string;
  transcript: TranscriptEntry[];
  availableStimuli: Stimulus[];
  shownStimulusLabels: string[];
};

export function decideStimulusMoment({
  discussionGuide,
  transcript,
  availableStimuli,
  shownStimulusLabels
}: StimulusDecisionInput) {
  const unseen = availableStimuli.filter(
    (stimulus) => !shownStimulusLabels.includes(stimulus.label)
  );

  if (!unseen.length) {
    return null;
  }

  const lastRespondentTurn = [...transcript]
    .reverse()
    .find((entry) => entry.speaker === "Respondent");

  const guideSections = parseDiscussionGuide(discussionGuide);

  for (const section of guideSections) {
    for (const trigger of section.explicitTriggers) {
      const match = unseen.find(
        (stimulus) => stimulus.label.toLowerCase() === trigger.toLowerCase()
      );

      if (match) {
        return {
          stimulus: match,
          reason: "explicit-trigger",
          note: `Stimulus ${match.label} displayed`
        };
      }
    }
  }

  if (!lastRespondentTurn) {
    return null;
  }

  const lowerTurn = lastRespondentTurn.text.toLowerCase();
  const autonomousMatch = unseen.find((stimulus) => {
    const labelKeyword = stimulus.label.toLowerCase().replace(/\s+/g, " ");
    return (
      lowerTurn.includes("pack") ||
      lowerTurn.includes("design") ||
      lowerTurn.includes("visual") ||
      lowerTurn.includes(labelKeyword)
    );
  });

  if (!autonomousMatch) {
    return null;
  }

  return {
    stimulus: autonomousMatch,
    reason: "autonomous-timing",
    note: `Stimulus ${autonomousMatch.label} displayed`
  };
}
