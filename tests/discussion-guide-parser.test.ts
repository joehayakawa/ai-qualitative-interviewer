import { describe, expect, it } from "vitest";

import {
  findExplicitTrigger,
  parseDiscussionGuide
} from "../lib/ai/discussion-guide-parser";

describe("parseDiscussionGuide", () => {
  it("extracts sections and explicit trigger phrases", () => {
    const sections = parseDiscussionGuide(`1. Intro
Warm up.

2. Stimulus section
Show Image P now after shopping behavior.
Show Image Q now when discussing design.`);

    expect(sections).toHaveLength(2);
    expect(sections[1]?.explicitTriggers).toEqual(["Image P", "Image Q"]);
  });

  it("matches explicit triggers inside a draft response", () => {
    const trigger = findExplicitTrigger(
      "Show Image P now after habits.",
      "Let's talk about Image P next."
    );

    expect(trigger).toBe("Image P");
  });
});
