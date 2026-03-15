"use client";

import { Mic, Radio, Volume2 } from "lucide-react";

import { Card } from "@/components/ui/card";

export function VoicePanel() {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Voice interview runtime
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          This panel is designed for OpenAI Realtime WebRTC sessions with
          ephemeral credentials issued from the server.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Radio,
            title: "Ephemeral session secret",
            text: "Create on the server, then connect the browser session."
          },
          {
            icon: Mic,
            title: "Bidirectional audio",
            text: "Microphone capture and playback live in the browser."
          },
          {
            icon: Volume2,
            title: "Transcript mirroring",
            text: "All turns are also persisted into canonical transcript tables."
          }
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <Icon className="h-5 w-5 text-blue-700" />
            <p className="mt-3 text-sm font-semibold text-slate-900">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
