import { TextChatPanel } from "@/components/interview/text-chat-panel";
import { TranscriptList } from "@/components/interview/transcript-list";
import { VoicePanel } from "@/components/interview/voice-panel";
import { VoiceRuntimeClient } from "@/components/interview/voice-runtime-client";
import { Card } from "@/components/ui/card";
import { demoSession } from "@/lib/demo-data";

type InterviewRoomPageProps = {
  params: Promise<{
    sessionToken: string;
  }>;
};

export default async function InterviewRoomPage({
  params
}: InterviewRoomPageProps) {
  const { sessionToken } = await params;

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <Card className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
          Interview room
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Live moderator session
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          Text and voice share the same server-owned session state, transcript
          store, and stimulus event model.
        </p>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <TextChatPanel session={demoSession} />
          <VoicePanel />
          <VoiceRuntimeClient sessionToken={sessionToken} />
        </div>
        <TranscriptList session={demoSession} />
      </div>
    </div>
  );
}
