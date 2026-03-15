export type GuideSection = {
  title: string;
  body: string;
  explicitTriggers: string[];
};

const triggerPattern = /show\s+([a-z0-9]+(?:\s+[a-z0-9]+)*)\s+now/gi;

export function parseDiscussionGuide(content: string): GuideSection[] {
  return content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const [firstLine, ...rest] = block.split("\n");
      const explicitTriggers = Array.from(block.matchAll(triggerPattern)).map(
        (match) => match[1]
      );

      return {
        title: firstLine.replace(/^\d+\.\s*/, ""),
        body: rest.join("\n").trim() || firstLine,
        explicitTriggers
      };
    });
}

export function findExplicitTrigger(
  guide: string,
  assistantDraft: string
): string | null {
  const guideSections = parseDiscussionGuide(guide);
  const lowerDraft = assistantDraft.toLowerCase();

  for (const section of guideSections) {
    for (const trigger of section.explicitTriggers) {
      if (lowerDraft.includes(trigger.toLowerCase())) {
        return trigger;
      }
    }
  }

  return null;
}
