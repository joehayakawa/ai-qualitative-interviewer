import { NextResponse } from "next/server";

import { demoProject, demoSession } from "@/lib/demo-data";
import { createInterviewSessionRecord } from "@/lib/repositories/interview-runtime-repository";
import { generateSessionToken, hashToken } from "@/lib/security/tokens";
import { interviewStartSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const payload = await request.json();
  const result = interviewStartSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid interview start payload", issues: result.error.flatten() },
      { status: 400 }
    );
  }

  const inviteToken = generateSessionToken();
  const sessionToken = generateSessionToken();
  const sessionId = crypto.randomUUID();

  await createInterviewSessionRecord({
    sessionId,
    projectId: result.data.projectId ?? demoProject.id,
    respondentName: result.data.respondentName,
    mode: result.data.mode,
    inviteTokenHash: hashToken(inviteToken),
    sessionTokenHash: hashToken(sessionToken),
    guideSnapshot: demoProject.discussionGuide,
    personaSnapshot: demoProject.persona,
    stimuliSnapshot: demoProject.stimuli,
    waitingRoomSnapshot: demoProject.waitingRoomQuestions,
    answers: result.data.answers
  });

  return NextResponse.json({
    data: {
      ...demoSession,
      id: sessionId,
      projectId: result.data.projectId ?? demoProject.id,
      respondentName: result.data.respondentName,
      mode: result.data.mode,
      questionnaireAnswers: result.data.answers
    },
    tokens: {
      inviteToken,
      inviteTokenHash: hashToken(inviteToken),
      sessionToken,
      sessionTokenHash: hashToken(sessionToken)
    }
  });
}
