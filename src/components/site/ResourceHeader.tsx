import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const textLink =
  "text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:decoration-foreground";

type ResourceHeaderProps = {
  currentPage: string;
  title: string;
  subtitle: string;
  metadata: readonly string[];
  children?: ReactNode;
};

/** Shared editorial opening for articles and interactive resources. */
export function ResourceHeader({ currentPage, title, subtitle, metadata, children }: ResourceHeaderProps) {
  return (
    <header className="personality-hero relative overflow-hidden px-6 pb-16 pt-44 md:px-10 md:pb-20 md:pt-52">
      <div className="mx-auto max-w-[40rem]">
        <nav aria-label="Breadcrumb" className="text-sm leading-relaxed text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link to="/" className={textLink}>Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>Resources</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">{currentPage}</li>
          </ol>
        </nav>
        <p className="eyebrow mt-10 flex items-center gap-4 text-muted-foreground">
          <span className="h-px w-10 shrink-0 bg-accent" aria-hidden="true" />
          Resources
        </p>
        <h1 className="editorial-page-title mt-6 max-w-[15ch]">{title}</h1>
        <p className="mt-6 font-serif text-2xl italic leading-snug text-muted-foreground md:text-3xl">{subtitle}</p>
        <ul className="mt-8 flex flex-col gap-1 border-y border-foreground/15 py-4 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
          {metadata.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {children ? (
          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
