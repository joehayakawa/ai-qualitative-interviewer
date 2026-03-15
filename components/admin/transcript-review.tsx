import Link from "next/link";

import { Card } from "@/components/ui/card";
import { formatTimestamp } from "@/lib/utils";
import type { InterviewSession } from "@/lib/types";

type TranscriptReviewProps = {
  projectId: string;
  session: InterviewSession;
};

export function TranscriptReview({
  projectId,
  session
}: TranscriptReviewProps) {
  return (
    <div className="space-y-6">
      <Card className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
              Transcript review
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Session {session.id}
            </h1>
          </div>
          <Link
            href={`/api/projects/${projectId}/sessions/${session.id}/export`}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Export transcript
          </Link>
        </div>
        <p className="text-sm leading-6 text-slate-600">
          PM-only review surface for transcript rows, stimulus notes, and the
          current session summary.
        </p>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Session state</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Current section
            </p>
            <p className="mt-2 text-sm font-medium text-slate-900">
              {session.state.currentSection}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Mode
            </p>
            <p className="mt-2 text-sm font-medium text-slate-900">
              {session.mode}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Shown stimuli
            </p>
            <p className="mt-2 text-sm font-medium text-slate-900">
              {session.state.shownStimulusLabels.join(", ") || "None"}
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 p-4 text-sm leading-6 text-slate-700">
          {session.state.runningSummary}
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Word-for-word transcript
        </h2>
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
            className="rounded-2xl border border-slate-200 px-4 py-3"
          >
            <p className="text-xs uppercase tracking-wide text-slate-500">
              [{formatTimestamp(entry.timestamp)}] [{entry.speaker}]
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{entry.text}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}
