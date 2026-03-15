import type { SessionEvent, TranscriptEntry } from "@/lib/types";

export function appendTranscriptEntry(
  transcript: TranscriptEntry[],
  speaker: TranscriptEntry["speaker"],
  text: string
): TranscriptEntry {
  const entry: TranscriptEntry = {
    id: `transcript-${transcript.length + 1}`,
    timestamp: new Date().toISOString(),
    speaker,
    text
  };

  transcript.push(entry);
  return entry;
}

export function createStimulusEvent(note: string): SessionEvent {
  return {
    id: `event-${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: "stimulus_displayed",
    note
  };
}

export function formatTranscriptForExport(
  transcript: TranscriptEntry[],
  events: SessionEvent[]
) {
  const transcriptLines = transcript.map(
    (entry) => `[${entry.timestamp}] [Speaker: ${entry.speaker}] ${entry.text}`
  );
  const eventLines = events.map((event) => `[${event.timestamp}] [Note] ${event.note}`);

  return [...eventLines, ...transcriptLines].sort().join("\n");
}
