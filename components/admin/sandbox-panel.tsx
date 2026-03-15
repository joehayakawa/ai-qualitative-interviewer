"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/lib/types";

type SandboxPanelProps = {
  project: Project;
};

export function SandboxPanel({ project }: SandboxPanelProps) {
  const [reply, setReply] = useState(
    "The sandbox is ready. Once OpenAI credentials are configured, wire this panel to the /api/interview/[sessionToken]/message route for live dry-runs."
  );

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Sandbox mode</h2>
        <p className="mt-1 text-sm text-slate-600">
          Dry-run the current guide and moderator persona before going live.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        Selected persona: {project.persona.presetId}
      </div>
      <textarea
        defaultValue="Probe how I choose between products in the sparkling water aisle."
        className="min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
      />
      <Button
        onClick={() =>
          setReply(
            "Sandbox response: Tell me more about the shelf cues that help you decide quickly. What specifically pulls your eye first?"
          )
        }
      >
        Run sample prompt
      </Button>
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        {reply}
      </div>
    </Card>
  );
}
