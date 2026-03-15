import { Card } from "@/components/ui/card";
import { formatTimestamp } from "@/lib/utils";
import type { InterviewSession } from "@/lib/types";

type TranscriptListProps = {
  session: InterviewSession;
};

export function TranscriptList({ session }: TranscriptListProps) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Transcript</h2>
        <p className="mt-1 text-sm text-slate-600">
          Word-for-word transcript rows with explicit system notes for
          displayed stimuli.
        </p>
      </div>
      <div className="space-y-3">
        {session.events.map((event) => (
          <div
            key={event.id}
            className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            [{formatTimestamp(event.timestamp)}] [Note: {event.note}]
          </div>
        ))}
        {session.transcript.map((entry) => (
          <div
            key={entry.id}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              [{formatTimestamp(entry.timestamp)}] [{entry.speaker}]
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{entry.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
