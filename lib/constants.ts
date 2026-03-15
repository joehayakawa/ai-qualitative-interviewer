export const INTERVIEW_LENGTHS = [15, 30, 60] as const;

export const PERSONA_PRESETS = [
  {
    id: "facilitator",
    name: "The Facilitator",
    description:
      "Neutral, calm, almost invisible. Uses open-ended probing and long silences."
  },
  {
    id: "psychologist",
    name: "The Psychologist",
    description:
      "Deep and emotionally perceptive. Uses laddering and emotional reflection."
  },
  {
    id: "investigative-journalist",
    name: "The Investigative Journalist",
    description:
      "Curious and sharp. Uses rapid follow-ups and challenges inconsistencies."
  },
  {
    id: "conversational-host",
    name: "The Conversational Host",
    description:
      "Warm, charismatic, and social. Uses humor and storytelling to make it feel relaxed."
  },
  {
    id: "strategic-guide",
    name: "The Strategic Guide",
    description:
      "Structured and flexible. Efficiently synthesizes comments and transitions between topics."
  },
  {
    id: "custom",
    name: "Custom persona",
    description: "Free-form persona written by the PM."
  }
] as const;

export const WAITING_ROOM_TYPES = ["single", "multiple", "open"] as const;
export const MAX_STIMULUS_IMAGES = 5;
export const MAX_STIMULUS_VIDEOS = 1;
export const MAX_VIDEO_DURATION_SECONDS = 30;
export const MAX_WAITING_ROOM_QUESTIONS = 5;
