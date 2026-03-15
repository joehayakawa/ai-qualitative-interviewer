import type { SessionEvent, TranscriptEntry } from "@/lib/types";

export function buildTranscriptDocument(
  transcript: TranscriptEntry[],
  events: SessionEvent[]
) {
  const lines = [
    ...events.map(
      (event) => `[${event.timestamp}] [Note: ${event.note}]`
    ),
    ...transcript.map(
      (entry) =>
        `[${entry.timestamp}] [Speaker: ${entry.speaker}] [Text: ${entry.text}]`
    )
  ];

  return lines.join("\n");
}
