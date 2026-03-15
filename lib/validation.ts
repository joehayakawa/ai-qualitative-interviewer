import { z } from "zod";

import {
  INTERVIEW_LENGTHS,
  MAX_STIMULUS_IMAGES,
  MAX_STIMULUS_VIDEOS,
  MAX_WAITING_ROOM_QUESTIONS,
  MAX_VIDEO_DURATION_SECONDS,
  WAITING_ROOM_TYPES
} from "@/lib/constants";

export const projectSchema = z.object({
  title: z.string().min(3).max(120),
  interviewLength: z.enum(INTERVIEW_LENGTHS.map(String) as [string, ...string[]]),
  discussionGuide: z.string().min(50).max(12000)
});

export const personaSchema = z.object({
  presetId: z.enum([
    "facilitator",
    "psychologist",
    "investigative-journalist",
    "conversational-host",
    "strategic-guide",
    "custom"
  ]),
  customDescription: z.string().max(1500).optional()
});

export const waitingRoomQuestionSchema = z.object({
  id: z.string(),
  prompt: z.string().min(5).max(300),
  type: z.enum(WAITING_ROOM_TYPES),
  required: z.boolean().default(true),
  options: z.array(z.string().min(1).max(100)).optional()
});

export const waitingRoomBuilderSchema = z
  .array(waitingRoomQuestionSchema)
  .max(MAX_WAITING_ROOM_QUESTIONS);

export const stimulusSchema = z
  .array(
    z.object({
      id: z.string(),
      type: z.enum(["image", "video"]),
      label: z.string().min(2).max(50),
      fileName: z.string().min(1),
      storagePath: z.string().min(1),
      durationSeconds: z.number().max(MAX_VIDEO_DURATION_SECONDS).nullable().optional()
    })
  )
  .superRefine((items, ctx) => {
    const images = items.filter((item) => item.type === "image");
    const videos = items.filter((item) => item.type === "video");

    if (images.length > MAX_STIMULUS_IMAGES) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Only ${MAX_STIMULUS_IMAGES} images are allowed.`
      });
    }

    if (videos.length > MAX_STIMULUS_VIDEOS) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Only ${MAX_STIMULUS_VIDEOS} video is allowed.`
      });
    }
  });

export const interviewStartSchema = z.object({
  projectId: z.string().uuid().optional(),
  respondentName: z.string().min(2).max(100),
  mode: z.enum(["text", "voice"]),
  answers: z.array(
    z.object({
      questionId: z.string(),
      questionPrompt: z.string(),
      value: z.union([z.string(), z.array(z.string())])
    })
  )
});

export const textTurnSchema = z.object({
  sessionId: z.string(),
  message: z.string().min(1).max(4000)
});
