import { NextResponse } from "next/server";

import { buildTranscriptDocument } from "@/lib/export/transcript-doc";
import { getInterviewSession } from "@/lib/repositories/session-repository";

type ExportRouteContext = {
  params: Promise<{
    projectId: string;
    sessionId: string;
  }>;
};

export async function GET(_: Request, context: ExportRouteContext) {
  const { sessionId } = await context.params;
  const session = await getInterviewSession(sessionId);
  const document = buildTranscriptDocument(session.transcript, session.events);

  return new NextResponse(document, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename=\"${session.id}-transcript.txt\"`
    }
  });
}
