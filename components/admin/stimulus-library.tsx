"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";
import { MAX_STIMULUS_IMAGES, MAX_STIMULUS_VIDEOS } from "@/lib/constants";
import type { Stimulus } from "@/lib/types";

type StimulusLibraryProps = {
  stimuli: Stimulus[];
};

export function StimulusLibrary({ stimuli }: StimulusLibraryProps) {
  const [items] = useState(stimuli);
  const images = useMemo(
    () => items.filter((item) => item.type === "image"),
    [items]
  );
  const videos = useMemo(
    () => items.filter((item) => item.type === "video"),
    [items]
  );

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Stimulus library
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Upload up to {MAX_STIMULUS_IMAGES} images and {MAX_STIMULUS_VIDEOS}{" "}
            video per project. This scaffold expects private Supabase storage.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-2 text-sm text-slate-600">
          {images.length}/{MAX_STIMULUS_IMAGES} images, {videos.length}/
          {MAX_STIMULUS_VIDEOS} video
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((stimulus) => (
          <div
            key={stimulus.id}
            className="rounded-2xl border border-slate-200 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900">
                {stimulus.label}
              </p>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {stimulus.type}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{stimulus.fileName}</p>
            {stimulus.description ? (
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {stimulus.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
