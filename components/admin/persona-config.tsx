"use client";

import { useState } from "react";

import { Card } from "@/components/ui/card";
import { PERSONA_PRESETS } from "@/lib/constants";
import type { PersonaConfig as PersonaConfigType } from "@/lib/types";

type PersonaConfigProps = {
  value: PersonaConfigType;
};

export function PersonaConfig({ value }: PersonaConfigProps) {
  const [selected, setSelected] = useState(value.presetId);

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Moderator vibe</h2>
        <p className="mt-1 text-sm text-slate-600">
          Select one of the predefined interviewing behaviors or provide a
          custom style.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {PERSONA_PRESETS.map((persona) => {
          const isActive = persona.id === selected;
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => setSelected(persona.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                isActive
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">
                {persona.name}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {persona.description}
              </p>
            </button>
          );
        })}
      </div>
      {selected === "custom" ? (
        <textarea
          defaultValue={value.customDescription}
          placeholder="Describe the custom moderation style."
          className="min-h-32 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-500"
        />
      ) : null}
    </Card>
  );
}
