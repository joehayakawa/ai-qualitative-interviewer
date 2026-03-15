import { NextResponse } from "next/server";

import { generateModeratorReply } from "@/lib/ai/respond";
import {
  appendSessionEvent,
  appendTranscriptEntries
} from "@/lib/repositories/interview-runtime-repository";
import { textTurnSchema } from "@/lib/validation";

type MessageRouteContext = {
  params: Promise<{
    sessionToken: string;
  }>;
};

export async function POST(request: Request, context: MessageRouteContext) {
  await context.params;
  const payload = await request.json();
  const result = textTurnSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid text turn payload", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  const reply = await generateModeratorReply(result.data.message);
  const timestamp = new Date().toISOString();

  await appendTranscriptEntries(result.data.sessionId, [
    {
      id: crypto.randomUUID(),
      timestamp,
      speaker: "Respondent",
      text: result.data.message
    },
    {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      speaker: "Moderator",
      text: reply.text
    }
  ]);

  if (reply.stimulus) {
    await appendSessionEvent(result.data.sessionId, {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      type: "stimulus_displayed",
      note: reply.stimulus
    });
  }

  return NextResponse.json({ data: reply });
}
