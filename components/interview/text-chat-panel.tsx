"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { InterviewSession } from "@/lib/types";

type TextChatPanelProps = {
  session: InterviewSession;
};

export function TextChatPanel({ session }: TextChatPanelProps) {
  const [messages, setMessages] = useState(session.transcript);
  const [draft, setDraft] = useState("");

  return (
    <Card className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Text interview</h2>
        <p className="mt-1 text-sm text-slate-600">
          Turn-based interview flow backed by the Responses API.
        </p>
      </div>

      <div className="flex-1 space-y-3 rounded-2xl bg-slate-50 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-6 ${
              message.speaker === "Moderator"
                ? "bg-white text-slate-900"
                : "ml-auto bg-slate-900 text-white"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type your response"
          className="min-h-24 flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
        />
        <Button
          className="sm:self-end"
          onClick={() => {
            if (!draft.trim()) {
              return;
            }

            setMessages((current) => [
              ...current,
              {
                id: `respondent-${current.length + 1}`,
                timestamp: new Date().toISOString(),
                speaker: "Respondent",
                text: draft
              }
            ]);
            setDraft("");
          }}
        >
          Send
        </Button>
      </div>
    </Card>
  );
}
