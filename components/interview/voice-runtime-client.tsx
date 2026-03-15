"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type VoiceRuntimeClientProps = {
  sessionToken: string;
};

export function VoiceRuntimeClient({
  sessionToken
}: VoiceRuntimeClientProps) {
  const [status, setStatus] = useState("Idle");
  const [payload, setPayload] = useState<string>("");

  async function createRealtimeSession() {
    setStatus("Requesting ephemeral realtime secret...");

    const response = await fetch(`/api/interview/${sessionToken}/realtime-secret`, {
      method: "POST"
    });
    const body = await response.json();

    if (!response.ok) {
      setStatus("Failed to create realtime secret.");
      setPayload(JSON.stringify(body, null, 2));
      return;
    }

    setStatus("Realtime session configuration ready.");
    setPayload(JSON.stringify(body.data, null, 2));
  }

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Voice runtime bootstrap
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Fetch the ephemeral OpenAI Realtime credentials from the server before
          creating a browser WebRTC connection.
        </p>
      </div>
      <Button onClick={createRealtimeSession}>Create realtime session</Button>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
        {status}
      </div>
      {payload ? (
        <pre className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-950 p-4 text-xs text-slate-100">
          {payload}
        </pre>
      ) : null}
    </Card>
  );
}
