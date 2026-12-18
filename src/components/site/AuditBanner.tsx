import { Button } from "@/components/ui/button";
import { websiteDiagnosis } from "@/data/site";

/** Immediately visible; the site owner controls launch by publishing. */
export function AuditBanner() {
  const banner = websiteDiagnosis.banner;
  return (
    <div className="audit-banner flex items-center justify-center bg-ink px-4 text-ink-foreground">
      <Button asChild variant="link" className="h-auto max-w-full whitespace-normal rounded-none px-0 py-2 text-center text-xs font-normal leading-5 text-ink-foreground">
        <a href={websiteDiagnosis.url} aria-label={banner.accessibleLabel}>
          <span>
            {banner.introduction} for <strong className="font-medium">{banner.currentPrice}</strong> through {banner.currentPriceThrough} ({banner.newPrice} in {banner.newPriceFrom}) <span aria-hidden="true">→</span>
          </span>
        </a>
      </Button>
    </div>
  );
}