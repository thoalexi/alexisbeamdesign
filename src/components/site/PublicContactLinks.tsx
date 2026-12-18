import { Instagram, Linkedin, Mail } from "lucide-react";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

type PublicContactLinksProps = {
  className?: string;
  inverse?: boolean;
  icons?: boolean;
};

/** Public contact destinations shared by the homepage contact area and footer. */
export function PublicContactLinks({ className, inverse = false, icons = false }: PublicContactLinksProps) {
  if (icons) {
    const iconLinkClass = cn(
      "inline-flex h-11 w-11 items-center justify-center transition-[color,transform] duration-300 motion-safe:hover:-translate-y-0.5",
      inverse ? "text-ink-foreground hover:text-ink-foreground/70" : "text-foreground hover:text-accent",
    );
    const iconProps = { size: 22, strokeWidth: 1.5, "aria-hidden": true } as const;
    return (
      <ul aria-label="Contact and social profiles" className={cn("flex items-center gap-3", className)}>
        <li>
          <a href={`mailto:${socials.email}`} aria-label={`Email Alexis Beam at ${socials.email}`} className={iconLinkClass}>
            <Mail {...iconProps} />
          </a>
        </li>
        <li>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className={iconLinkClass}>
            <Linkedin {...iconProps} />
            <span className="sr-only">LinkedIn (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className={iconLinkClass}>
            <Instagram {...iconProps} />
            <span className="sr-only">Instagram (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    );
  }

  const linkClass = cn(
    "link-underline inline-flex min-h-11 items-center break-all py-2 text-sm",
    inverse ? "text-ink-foreground" : "text-foreground",
  );

  return (
    <div className={className}>
      <a href={`mailto:${socials.email}`} aria-label={`Email Alexis Beam at ${socials.email}`} className={linkClass}>
        {socials.email}
      </a>
      <ul aria-label="Social profiles" className="flex flex-wrap gap-x-6">
        <li>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
