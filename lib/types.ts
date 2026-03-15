import type { INTERVIEW_LENGTHS, WAITING_ROOM_TYPES } from "@/lib/constants";

export type InterviewLength = (typeof INTERVIEW_LENGTHS)[number];
export type WaitingRoomQuestionType = (typeof WAITING_ROOM_TYPES)[number];

export type PersonaPresetId =
  | "facilitator"
  | "psychologist"
  | "investigative-journalist"
  | "conversational-host"
  | "strategic-guide"
  | "custom";

export type Stimulus = {
  id: string;
  projectId: string;
  label: string;
  type: "image" | "video";
  fileName: string;
  storagePath: string;
  durationSeconds?: number | null;
  sortOrder: number;
  description?: string;
};

export type WaitingRoomQuestion = {
  id: string;
  prompt: string;
  type: WaitingRoomQuestionType;
  required: boolean;
  options?: string[];
};

export type PersonaConfig = {
  presetId: PersonaPresetId;
  customDescription?: string;
};

export type Project = {
  id: string;
  title: string;
  interviewLength: InterviewLength;
  discussionGuide: string;
  createdAt: string;
  updatedAt: string;
  persona: PersonaConfig;
  stimuli: Stimulus[];
  waitingRoomQuestions: WaitingRoomQuestion[];
};

export type RespondentAnswer = {
  questionId: string;
  questionPrompt: string;
  value: string | string[];
};

export type TranscriptEntry = {
  id: string;
  timestamp: string;
  speaker: "Moderator" | "Respondent";
  text: string;
};

export type SessionEvent =
  | {
      id: string;
      timestamp: string;
      type: "stimulus_displayed";
      note: string;
    }
  | {
      id: string;
      timestamp: string;
      type:
        | "session_started"
        | "session_completed"
        | "mode_selected"
        | "system_note";
      note: string;
    };

export type InterviewSession = {
  id: string;
  projectId: string;
  respondentName: string;
  mode: "text" | "voice";
  createdAt: string;
  questionnaireAnswers: RespondentAnswer[];
  transcript: TranscriptEntry[];
  events: SessionEvent[];
  state: {
    runningSummary: string;
    currentSection: string;
    shownStimulusLabels: string[];
  };
};
