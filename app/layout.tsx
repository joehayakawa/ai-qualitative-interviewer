import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { AppHeader } from "@/components/layout/app-header";

import "./globals.css";

export const metadata: Metadata = {
  title: "AI Qualitative Interviewer",
  description:
    "A mobile-first qualitative interview platform with PM controls, AI moderation, and transcript storage."
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50">
          <AppHeader />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
