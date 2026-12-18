import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/site/Header";
import { PublicContactLinks } from "@/components/site/PublicContactLinks";
import { ResourceNavigationLink } from "@/components/site/ResourceNavigationLink";
import { ServiceNavigationLink } from "@/components/site/ServiceNavigationLink";
import { clientPortalUrl, footerAnchorLinks, inquiryCopy, resourcesNavigation, serviceNavigation } from "@/data/site";

const headingClass = "eyebrow text-ink-foreground/75";
const linkClass = "link-underline inline-flex min-h-11 items-center py-1 text-sm";

/** The same complete footer on every public route, rendered once by the root layout. */
export function Footer() {
  const exploreLinks = footerAnchorLinks.filter((link) => link.id !== "services");
  const footerResources = resourcesNavigation
    .filter((item) => item.entry !== "website_diagnosis")
    .map((item) => item.entry === "storefront_guide" ? { ...item, label: "Choosing a Storefront" } : item);

  return (
    <footer className="bg-ink px-6 py-10 text-ink-foreground md:px-10 md:py-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="min-w-0">
            <Wordmark className="text-3xl xl:text-4xl" />
            <p className="mt-2 font-serif text-lg italic text-ink-foreground/75">Thoughtfully designed. Purposefully built.</p>
            <PublicContactLinks icons inverse className="mt-3" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:col-span-3 lg:gap-x-8">
            <div>
              <p className={headingClass}>Services</p>
              <ul className="mt-2">
                {serviceNavigation.map((item) => (
                  <li key={item.label}>
                    <ServiceNavigationLink item={item} className={linkClass} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={headingClass}>Resources</p>
              <ul className="mt-2">
                {footerResources.map((item) => (
                  <li key={item.entry}>
                    <ResourceNavigationLink item={item} placement="footer" showNote={false} className={linkClass} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className={headingClass}>Explore</p>
              <ul className="mt-2 grid grid-cols-2 gap-x-5 sm:block">
                {exploreLinks.map((link) => (
                  <li key={link.id}>
                    <Link to="/" hash={link.id} className={linkClass}>{link.label}</Link>
                  </li>
                ))}
                <li><a href={clientPortalUrl} className={linkClass}>Client Login</a></li>
                <li><Link to="/" hash="contact" className={linkClass}>{inquiryCopy.primaryCta}</Link></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink-foreground/15 pt-5 text-xs text-ink-foreground/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meant To Beam LLC, doing business as Alexis Beam Design.</p>
          <Link to="/privacy-policy" className="link-underline inline-flex min-h-11 items-center self-start sm:self-auto">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
