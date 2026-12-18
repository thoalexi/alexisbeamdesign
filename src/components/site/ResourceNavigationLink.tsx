import { Link } from "@tanstack/react-router";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { type ResourceDestination } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href" | "target"> & {
  item: ResourceDestination;
  /** Where the link sits, so one CTA can be told apart by placement in analytics. */
  placement: string;
  /** The qualifier's colour, so the same link stays readable on light and dark backgrounds. */
  noteClassName?: string | undefined;
};

/** The label plus its qualifier, so free and paid offerings read differently everywhere. */
function ResourceLabel({ item, noteClassName }: { item: ResourceDestination; noteClassName?: string | undefined }) {
  return (
    <span className="flex flex-col gap-1">
      <span>{item.label}</span>
      <span className={cn("text-xs font-normal text-muted-foreground", noteClassName)}>{item.note}</span>
    </span>
  );
}

/** One destination definition is shared by desktop, mobile, and footer links. */
export const ResourceNavigationLink = forwardRef<HTMLAnchorElement, Props>(function ResourceNavigationLink(
  { item, placement, noteClassName, ...props },
  ref,
) {
  const tracking = {
    "data-cta-entry": item.url ? "website_diagnosis" : "health_check",
    "data-cta-label": item.label,
    "data-cta-placement": placement,
  } as Record<string, string>;

  if (item.url !== undefined) {
    return (
      <a {...props} {...tracking} ref={ref} href={item.url} target="_blank" rel="noopener noreferrer">
        <ResourceLabel item={item} noteClassName={noteClassName} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link {...props} {...tracking} ref={ref} to={item.to}>
      <ResourceLabel item={item} noteClassName={noteClassName} />
    </Link>
  );
});
