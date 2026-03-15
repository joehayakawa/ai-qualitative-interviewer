import { describe, expect, it } from "vitest";

import { demoSession } from "../lib/demo-data";
import { buildTranscriptDocument } from "../lib/export/transcript-doc";

describe("buildTranscriptDocument", () => {
  it("renders notes and transcript rows in export format", () => {
    const document = buildTranscriptDocument(
      demoSession.transcript,
      demoSession.events
    );

    expect(document).toContain("[Speaker: Moderator]");
    expect(document).toContain("[Note: Stimulus Image P displayed]");
  });
});
