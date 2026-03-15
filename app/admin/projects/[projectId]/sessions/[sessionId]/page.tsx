import { TranscriptReview } from "@/components/admin/transcript-review";
import { getInterviewSession } from "@/lib/repositories/session-repository";

type SessionReviewPageProps = {
  params: Promise<{
    projectId: string;
    sessionId: string;
  }>;
};

export default async function SessionReviewPage({
  params
}: SessionReviewPageProps) {
  const { projectId, sessionId } = await params;
  const session = await getInterviewSession(sessionId);

  return <TranscriptReview projectId={projectId} session={session} />;
}
