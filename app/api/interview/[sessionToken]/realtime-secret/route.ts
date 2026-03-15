import { NextResponse } from "next/server";

import { assertEnv, runtimeConfig } from "@/lib/env";
import { openAIModels } from "@/lib/openai";

type RealtimeSecretContext = {
  params: Promise<{
    sessionToken: string;
  }>;
};

export async function POST(_: Request, context: RealtimeSecretContext) {
  await context.params;

  if (!runtimeConfig.hasOpenAI) {
    return NextResponse.json({
      data: {
        mode: "demo",
        session: {
          type: "realtime",
          model: openAIModels.realtime
        }
      }
    });
  }

  const response = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${assertEnv("OPENAI_API_KEY")}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      session: {
        type: "realtime",
        model: openAIModels.realtime,
        audio: {
          output: {
            voice: "marin"
          }
        }
      }
    })
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to create realtime client secret." },
      { status: response.status }
    );
  }

  const data = await response.json();
  return NextResponse.json({ data });
}
