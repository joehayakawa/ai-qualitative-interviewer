import type { InterviewSession, Project } from "@/lib/types";

export const demoProject: Project = {
  id: "11111111-1111-1111-1111-111111111111",
  title: "Sparkling Water Concept Exploration",
  interviewLength: 30,
  discussionGuide: `1. Warm-up and category habits
Ask the respondent about how they currently choose flavored sparkling water and what emotional jobs the category serves.

2. Concept reaction
Introduce the positioning statement and probe for what feels distinctive, believable, or confusing.

3. Stimulus section
Show Image P now after the respondent has described their current shopping behavior.
Show Image Q now when discussing visual shelf standout.

4. Close
Summarize what you heard and ask for final advice to the brand team.`,
  createdAt: "2026-03-15T00:00:00.000Z",
  updatedAt: "2026-03-15T00:00:00.000Z",
  persona: {
    presetId: "strategic-guide"
  },
  stimuli: [
    {
      id: "stimulus-image-p",
      projectId: "11111111-1111-1111-1111-111111111111",
      label: "Image P",
      type: "image",
      fileName: "image-p.jpg",
      storagePath: "11111111-1111-1111-1111-111111111111/image-p.jpg",
      sortOrder: 1,
      description: "Can design board"
    },
    {
      id: "stimulus-image-q",
      projectId: "11111111-1111-1111-1111-111111111111",
      label: "Image Q",
      type: "image",
      fileName: "image-q.jpg",
      storagePath: "11111111-1111-1111-1111-111111111111/image-q.jpg",
      sortOrder: 2,
      description: "Shelf lineup board"
    }
  ],
  waitingRoomQuestions: [
    {
      id: "q-1",
      prompt: "How often do you drink sparkling water?",
      type: "single",
      required: true,
      options: ["Daily", "A few times a week", "Rarely"]
    },
    {
      id: "q-2",
      prompt: "Which brands do you buy most often?",
      type: "multiple",
      required: true,
      options: ["LaCroix", "Perrier", "Spindrift", "Store brand"]
    },
    {
      id: "q-3",
      prompt: "Tell us what you want most from this category.",
      type: "open",
      required: true
    }
  ]
};

export const demoSession: InterviewSession = {
  id: "session-demo-001",
  projectId: demoProject.id,
  respondentName: "Avery",
  mode: "text",
  createdAt: "2026-03-15T00:00:00.000Z",
  questionnaireAnswers: [
    {
      questionId: "q-1",
      questionPrompt: "How often do you drink sparkling water?",
      value: "A few times a week"
    },
    {
      questionId: "q-2",
      questionPrompt: "Which brands do you buy most often?",
      value: ["Spindrift", "Store brand"]
    },
    {
      questionId: "q-3",
      questionPrompt: "Tell us what you want most from this category.",
      value: "I want something that feels refreshing without being too sweet."
    }
  ],
  transcript: [
    {
      id: "t-1",
      timestamp: "2026-03-15T00:00:10.000Z",
      speaker: "Moderator",
      text: "Thanks for joining. To start, tell me about the last time you chose a sparkling water."
    },
    {
      id: "t-2",
      timestamp: "2026-03-15T00:00:25.000Z",
      speaker: "Respondent",
      text: "I was looking for something crisp, and I usually gravitate to flavors that feel light."
    }
  ],
  events: [
    {
      id: "e-1",
      timestamp: "2026-03-15T00:00:05.000Z",
      type: "session_started",
      note: "Session started"
    },
    {
      id: "e-2",
      timestamp: "2026-03-15T00:01:05.000Z",
      type: "stimulus_displayed",
      note: "Stimulus Image P displayed"
    }
  ],
  state: {
    runningSummary:
      "Respondent drinks sparkling water a few times a week and prioritizes refreshment over sweetness.",
    currentSection: "Concept reaction",
    shownStimulusLabels: ["Image P"]
  }
};
