import Link from "next/link";
import { ArrowRight, Mic, ShieldCheck, Sparkles, Upload } from "lucide-react";

import { Card } from "@/components/ui/card";

const pillars = [
  {
    title: "Project management",
    description:
      "Configure interview length, discussion guide, personas, waiting-room questions, and sandbox validation."
  },
  {
    title: "Text and voice interviews",
    description:
      "Run AI-moderated interviews with either turn-based text or low-latency speech-to-speech."
  },
  {
    title: "Secure transcript storage",
    description:
      "Persist transcript rows, stimulus notes, and session metadata with PM-only access controls."
  }
];

const links = [
  {
    href: "/admin/projects",
    title: "Open admin dashboard",
    icon: Sparkles
  },
  {
    href: "/interview/demo-session/waiting-room",
    title: "Open respondent waiting room",
    icon: Mic
  }
];

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">
            Qualitative marketing research
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
            Interview respondents with a configurable AI moderator.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            This app scaffolds a full PM workflow, respondent onboarding,
            server-owned AI orchestration, and transcript auditing for
            one-on-one research interviews.
          </p>
          <div className="flex flex-wrap gap-3">
            {links.map(({ href, title, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                <Icon className="h-4 w-4" />
                {title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4 text-blue-900">
            <ShieldCheck className="h-5 w-5" />
            <p className="text-sm font-medium">
              Built for PM-only transcript access with Supabase RLS and private
              storage.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-amber-50 p-4 text-amber-900">
            <Upload className="h-5 w-5" />
            <p className="text-sm font-medium">
              Supports up to 5 images and 1 short video stimulus per project.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-600">
            Environment setup:
            <br />
            copy `.env.example` to `.env.local` and add Supabase + OpenAI keys.
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <Card key={pillar.title} className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">
              {pillar.title}
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              {pillar.description}
            </p>
          </Card>
        ))}
      </section>
    </div>
  );
}
