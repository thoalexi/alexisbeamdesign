import { fillTemplate, type AssessmentConfig } from "@/lib/assessment";

/** Completion only, never a score. Sticks just below the fixed site header (banner, menu and personality row), whose height the top offsets match. */
export function ProgressIndicator({ config, answered }: { config: AssessmentConfig; answered: number }) {
  const total = config.questions.length;
  const text = fillTemplate(config.ui.progress, { answered, total });
  return (
    <div className="sticky top-[165px] z-30 -mx-6 border-b border-foreground/20 bg-background px-6 py-3 sm:top-[149px] sm:mx-0 sm:px-0">
      <div className="flex items-center gap-4">
        <p className="shrink-0 text-sm font-medium tabular-nums text-foreground">{text}</p>
        <div
          role="progressbar"
          aria-label={config.ui.progressLabel}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={answered}
          aria-valuetext={text}
          className="h-1 min-w-0 flex-1 bg-foreground/15"
        >
          <div className="h-full bg-foreground transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${total ? (answered / total) * 100 : 0}%` }} />
        </div>
      </div>
    </div>
  );
}
