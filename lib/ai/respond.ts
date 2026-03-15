import { demoProject, demoSession } from "@/lib/demo-data";
import { runtimeConfig } from "@/lib/env";
import { createOpenAIClient, openAIModels } from "@/lib/openai";

import { buildModeratorInstructions } from "@/lib/ai/moderator-prompt";
import { decideStimulusMoment } from "@/lib/ai/stimulus-engine";

export async function generateModeratorReply(userMessage: string) {
  if (!runtimeConfig.hasOpenAI) {
    const stimulusDecision = decideStimulusMoment({
      discussionGuide: demoProject.discussionGuide,
      transcript: [
        ...demoSession.transcript,
        {
          id: "runtime-input",
          timestamp: new Date().toISOString(),
          speaker: "Respondent",
          text: userMessage
        }
      ],
      availableStimuli: demoProject.stimuli,
      shownStimulusLabels: demoSession.state.shownStimulusLabels
    });

    return {
      text: `Thanks, that helps. Tell me more about what makes that feel right for you in the moment.`,
      stimulus: stimulusDecision?.note ?? null
    };
  }

  const client = createOpenAIClient();
  const instructions = buildModeratorInstructions(demoProject, demoSession);
  const response = await client.responses.create({
    model: openAIModels.text,
    instructions,
    input: [
      {
        role: "user",
        content: userMessage
      }
    ]
  });

  const stimulusDecision = decideStimulusMoment({
    discussionGuide: demoProject.discussionGuide,
    transcript: [
      ...demoSession.transcript,
      {
        id: "runtime-input",
        timestamp: new Date().toISOString(),
        speaker: "Respondent",
        text: userMessage
      }
    ],
    availableStimuli: demoProject.stimuli,
    shownStimulusLabels: demoSession.state.shownStimulusLabels
  });

  return {
    text: response.output_text,
    stimulus: stimulusDecision?.note ?? null
  };
}
