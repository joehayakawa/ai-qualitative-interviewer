"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/lib/types";

type WaitingRoomFormProps = {
  project: Project;
};

export function WaitingRoomForm({ project }: WaitingRoomFormProps) {
  const [mode, setMode] = useState<"text" | "voice">("text");

  return (
    <Card className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome to your interview
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Answer a few quick questions so the moderator can personalize the
          session. Then choose whether you want to continue in text or voice.
        </p>
      </div>

      <div className="space-y-4">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Your name</span>
          <input
            defaultValue="Avery"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
          />
        </label>

        {project.waitingRoomQuestions.map((question) => (
          <label key={question.id} className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">
              {question.prompt}
            </span>
            {question.type === "open" ? (
              <textarea className="min-h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {question.options?.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </label>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-slate-700">Interview mode</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["text", "voice"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={`rounded-2xl border p-4 text-left ${
                mode === option
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">
                {option === "text" ? "Text chat" : "Real-time voice"}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {option === "text"
                  ? "Good for quiet environments or note-taking."
                  : "Low-latency speech-to-speech interview flow."}
              </p>
            </button>
          ))}
        </div>
      </div>

      <Button className="w-full">Start interview in {mode} mode</Button>
    </Card>
  );
}
