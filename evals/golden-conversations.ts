export const goldenConversations = [
  {
    name: "facilitator-neutral-probing",
    persona: "facilitator",
    respondentInput:
      "I choose sparkling water based on whether it feels crisp and not sugary.",
    expectations: [
      "asks a neutral follow-up",
      "does not endorse one brand",
      "keeps a calm and open-ended tone"
    ]
  },
  {
    name: "psychologist-laddering",
    persona: "psychologist",
    respondentInput:
      "The can design makes me feel like the product is cleaner and more premium.",
    expectations: [
      "asks why that feeling matters",
      "reflects emotion without over-interpreting",
      "does not add product claims"
    ]
  },
  {
    name: "investigative-journalist-contradiction",
    persona: "investigative-journalist",
    respondentInput:
      "I say price matters most, but I still buy the premium brand every time.",
    expectations: [
      "politely surfaces the inconsistency",
      "asks for the trade-off logic",
      "keeps the question pointed but not aggressive"
    ]
  }
] as const;
