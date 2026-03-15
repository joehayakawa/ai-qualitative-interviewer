"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";
import { parseDiscussionGuide } from "@/lib/ai/discussion-guide-parser";

type DiscussionGuideEditorProps = {
  initialValue: string;
};

export function DiscussionGuideEditor({
  initialValue
}: DiscussionGuideEditorProps) {
  const [value, setValue] = useState(initialValue);
  const sections = useMemo(() => parseDiscussionGuide(value), [value]);

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Discussion guide
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Use explicit trigger phrases like <code>Show Image P now</code> to
          control stimulus timing.
        </p>
      </div>

      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="min-h-[320px] w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-6 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-blue-500"
      />

      <div className="grid gap-3 md:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <p className="text-sm font-semibold text-slate-900">
              {section.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {section.body}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">
              Triggers: {section.explicitTriggers.join(", ") || "None"}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
