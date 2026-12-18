import { useState } from "react";

type Experience = {
  id: string;
  label: string;
  headline: string;
  supporting: string;
  buttons: readonly string[];
  credibility?: string;
};

export type ExperienceDemoCopy = {
  heading: string;
  company: string;
  caption: string;
  prompt: string;
  experiences: readonly Experience[];
  explanation: readonly string[];
};

/** What a screen reader hears in place of the drawn preview: the same content, in reading order. */
function describe(company: string, experience: Experience): string {
  return [
    `${experience.label}: homepage preview for ${company}`,
    `Headline: ${experience.headline}`,
    `Supporting copy: ${experience.supporting}`,
    `${experience.buttons.length === 1 ? "Button" : "Buttons"}: ${experience.buttons.join(", ")}.`,
    ...(experience.credibility ? [experience.credibility] : []),
  ].join(" ");
}

/**
 * Two drawn homepage previews that differ only in their content, and a question about them.
 * The choice is kept for this visit only: it is never saved and has no part in any assessment.
 */
export function ExperienceDemo({ copy, headingId }: { copy: ExperienceDemoCopy; headingId: string }) {
  const [choice, setChoice] = useState<string | null>(null);
  const promptId = `${headingId}-prompt`;

  return (
    <div>
      <h2 id={headingId} className="font-serif text-3xl leading-tight md:text-[2.5rem]">{copy.heading}</h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-6">
        {copy.experiences.map((experience) => (
          <figure key={experience.id} className="flex flex-col">
            <figcaption className="eyebrow text-foreground">{experience.label}</figcaption>
            <div
              role="img"
              aria-label={describe(copy.company, experience)}
              className="mt-3 flex grow flex-col border border-foreground/40 bg-background text-foreground"
            >
              <p className="border-b border-foreground/20 px-5 py-3 font-serif text-lg leading-tight">{copy.company}</p>
              <div className="px-5 pb-8 pt-7">
                <p className="font-serif text-[1.75rem] leading-[1.1]">{experience.headline}</p>
                <p className="mt-3 text-sm leading-relaxed">{experience.supporting}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.buttons.map((button) => (
                    <span key={button} className="inline-flex min-h-9 items-center bg-foreground px-3.5 text-xs font-medium text-background">
                      {button}
                    </span>
                  ))}
                </div>
                {experience.credibility ? <p className="mt-5 text-xs leading-relaxed">{experience.credibility}</p> : null}
              </div>
            </div>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-sm text-foreground">{copy.caption}</p>

      <p id={promptId} className="mt-12 font-serif text-2xl leading-snug md:text-3xl">{copy.prompt}</p>
      <div role="group" aria-labelledby={promptId} className="mt-6 flex flex-wrap gap-3">
        {copy.experiences.map((experience) => {
          const selected = choice === experience.id;
          return (
            <button
              key={experience.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setChoice(experience.id)}
              className={`inline-flex min-h-12 items-center justify-center border border-foreground px-6 text-sm font-medium transition-colors duration-300 ${
                selected ? "bg-foreground text-background" : "bg-transparent text-foreground hover:bg-foreground hover:text-background"
              }`}
            >
              {experience.label}
            </button>
          );
        })}
      </div>

      {/* Always on the page so the explanation is announced when it arrives. `rise` only animates when motion is allowed. */}
      <div aria-live="polite">
        {choice ? (
          <div className="rise mt-10 space-y-5 border-l-2 border-foreground pl-5 text-lg leading-relaxed text-foreground/85">
            {copy.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ) : null}
      </div>
    </div>
  );
}
