import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

type PublicContactLinksProps = {
  className?: string;
  inverse?: boolean;
};

/** Public contact destinations shared by the homepage contact area and footer. */
export function PublicContactLinks({ className, inverse = false }: PublicContactLinksProps) {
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
