import type { ReactNode } from "react";
import type { AssessmentSectionConfig } from "@/lib/assessment";

export function AssessmentSection({ section, headingId, children }: { section: AssessmentSectionConfig; headingId: string; children: ReactNode }) {
  return (
    <section aria-labelledby={headingId} className="mt-14 border-t border-foreground/15 pt-10 first-of-type:mt-10 first-of-type:border-t-0 first-of-type:pt-0">
      <p className="eyebrow text-foreground">
        {String(section.number).padStart(2, "0")} <span aria-hidden="true">/</span> {section.principle}
      </p>
      <h3 id={headingId} className="mt-3 font-serif text-3xl leading-tight">{section.title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-foreground/85">{section.intro}</p>
      {section.note ? <p className="mt-5 border-l-2 border-accent pl-4 text-base leading-relaxed text-foreground">{section.note}</p> : null}
      <div className="mt-10 space-y-10">{children}</div>
    </section>
  );
}
