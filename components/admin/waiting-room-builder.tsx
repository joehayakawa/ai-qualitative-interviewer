"use client";

import { useState } from "react";

import { Card } from "@/components/ui/card";
import { MAX_WAITING_ROOM_QUESTIONS } from "@/lib/constants";
import type { WaitingRoomQuestion } from "@/lib/types";

type WaitingRoomBuilderProps = {
  questions: WaitingRoomQuestion[];
};

export function WaitingRoomBuilder({
  questions
}: WaitingRoomBuilderProps) {
  const [items] = useState(questions);

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Waiting room questionnaire
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Configure up to {MAX_WAITING_ROOM_QUESTIONS} onboarding questions
            and pass the answers into moderator memory.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-2 text-sm text-slate-600">
          {items.length}/{MAX_WAITING_ROOM_QUESTIONS} questions
        </div>
      </div>

      <div className="space-y-3">
        {items.map((question, index) => (
          <div
            key={question.id}
            className="rounded-2xl border border-slate-200 p-4"
          >
            <p className="text-sm font-semibold text-slate-900">
              {index + 1}. {question.prompt}
            </p>
            <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">
              {question.type} {question.required ? "Required" : "Optional"}
            </p>
            {question.options?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {question.options.map((option) => (
                  <span
                    key={option}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  >
                    {option}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
