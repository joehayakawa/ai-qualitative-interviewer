import { WaitingRoomForm } from "@/components/respondent/waiting-room-form";
import { Card } from "@/components/ui/card";
import { demoProject } from "@/lib/demo-data";

export default function WaitingRoomPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <Card className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
            Respondent waiting room
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            {demoProject.title}
          </h1>
          <p className="text-sm leading-6 text-slate-600">
            This mobile-first waiting room collects onboarding answers, lets
            the respondent choose text or voice, and seeds the moderator memory
            before the greeting.
          </p>
        </Card>

        <WaitingRoomForm project={demoProject} />
      </div>
    </div>
  );
}
