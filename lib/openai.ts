import OpenAI from "openai";

import { assertEnv, env } from "@/lib/env";

export function createOpenAIClient() {
  return new OpenAI({
    apiKey: assertEnv("OPENAI_API_KEY")
  });
}

export const openAIModels = {
  text: env.OPENAI_TEXT_MODEL,
  realtime: env.OPENAI_REALTIME_MODEL
};
