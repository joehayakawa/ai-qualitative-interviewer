"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INTERVIEW_LENGTHS } from "@/lib/constants";

export function CreateProjectForm() {
  const [title, setTitle] = useState("New concept exploration");
  const [length, setLength] = useState(String(INTERVIEW_LENGTHS[1]));

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Create project
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Kick off a new interview project with a title and target length.
        </p>
      </div>
      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">Title</span>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-700">
          Interview length
        </span>
        <select
          value={length}
          onChange={(event) => setLength(event.target.value)}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
        >
          {INTERVIEW_LENGTHS.map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} minutes
            </option>
          ))}
        </select>
      </label>
      <Button>Create draft project</Button>
    </Card>
  );
}
