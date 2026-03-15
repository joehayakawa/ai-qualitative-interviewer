import { describe, expect, it } from "vitest";

import { decideStimulusMoment } from "../lib/ai/stimulus-engine";
import { demoProject, demoSession } from "../lib/demo-data";

describe("decideStimulusMoment", () => {
  it("prioritizes explicit guide triggers", () => {
    const decision = decideStimulusMoment({
      discussionGuide: demoProject.discussionGuide,
      transcript: demoSession.transcript,
      availableStimuli: demoProject.stimuli,
      shownStimulusLabels: []
    });

    expect(decision?.reason).toBe("explicit-trigger");
    expect(decision?.stimulus.label).toBe("Image P");
  });

  it("returns null when all stimuli were already shown", () => {
    const decision = decideStimulusMoment({
      discussionGuide: demoProject.discussionGuide,
      transcript: demoSession.transcript,
      availableStimuli: demoProject.stimuli,
      shownStimulusLabels: ["Image P", "Image Q"]
    });

    expect(decision).toBeNull();
  });
});
