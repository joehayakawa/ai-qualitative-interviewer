import { NextResponse } from "next/server";
import { z } from "zod";

import { appendSessionEvent } from "@/lib/repositories/interview-runtime-repository";

const eventPayloadSchema = z.object({
  sessionId: z.string(),
  type: z.enum([
    "session_started",
    "mode_selected",
    "stimulus_displayed",
    "session_completed",
    "system_note"
  ]),
  note: z.string().min(1).max(500),
  payload: z.record(z.string(), z.unknown()).optional()
});

type EventRouteContext = {
  params: Promise<{
    sessionToken: string;
  }>;
};

export async function POST(request: Request, context: EventRouteContext) {
  await context.params;
  const payload = await request.json();
  const result = eventPayloadSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid event payload", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  const event = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...result.data
  };

  await appendSessionEvent(result.data.sessionId, {
    id: event.id,
    timestamp: event.timestamp,
    type: event.type,
    note: event.note
  });

  return NextResponse.json({
    data: event
  });
}
