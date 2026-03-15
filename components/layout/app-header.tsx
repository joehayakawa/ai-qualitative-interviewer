import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/interview/demo-session/waiting-room", label: "Respondent flow" }
];

export function AppHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="space-y-1">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            AI Qualitative Interviewer
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Next.js</Badge>
            <Badge>Supabase</Badge>
            <Badge>OpenAI Responses + Realtime</Badge>
          </div>
        </div>
        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 transition hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
          <Button variant="secondary">Single PM mode</Button>
        </nav>
      </div>
    </header>
  );
}
