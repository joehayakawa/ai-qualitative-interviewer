"use client";

import { useState } from "react";

import { INTERVIEW_LENGTHS } from "@/lib/constants";
import type { Project } from "@/lib/types";

type ProjectSettingsFormProps = {
  project: Project;
};

export function ProjectSettingsForm({ project }: ProjectSettingsFormProps) {
  const [title, setTitle] = useState(project.title);
  const [length, setLength] = useState(String(project.interviewLength));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Project settings
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Edit the project title and target interview length.
        </p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_220px]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Title</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            Interview length
          </span>
          <select
            value={length}
            onChange={(event) => setLength(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
          >
            {INTERVIEW_LENGTHS.map((value) => (
              <option key={value} value={value}>
                {value} minutes
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
