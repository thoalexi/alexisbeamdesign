import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/site/Header";
import { PublicContactLinks } from "@/components/site/PublicContactLinks";
import { ResourceNavigationLink } from "@/components/site/ResourceNavigationLink";
import { ServiceNavigationLink } from "@/components/site/ServiceNavigationLink";
import { clientPortalUrl, footerAnchorLinks, inquiryCopy, resourcesNavigation, serviceNavigation } from "@/data/site";

const headingClass = "eyebrow text-ink-foreground/75";
const linkClass = "link-underline inline-flex min-h-11 items-start py-2 text-sm";

/** The same complete footer on every public route, rendered once by the root layout. */
export function Footer() {
  const exploreLinks = footerAnchorLinks.filter((link) => link.id !== "services");

  return (
    <footer className="bg-ink px-6 pb-10 pt-16 text-ink-foreground md:px-10 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 xl:grid-cols-12 xl:gap-16">
          <div className="xl:col-span-4">
            <Wordmark className="text-4xl md:text-5xl" />
            <p className="mt-3 font-serif text-xl italic text-ink-foreground/75">Thoughtfully designed. Purposefully built.</p>
            <div className="mt-8">
              <p className={headingClass}>Contact</p>
              <PublicContactLinks inverse className="mt-3" />
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:col-span-8">
            <div>
              <p className={headingClass}>Services</p>
              <ul className="mt-3 space-y-1">
                {serviceNavigation.map((item) => (
                  <li key={item.label}>
                    <ServiceNavigationLink item={item} className={linkClass} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={headingClass}>Resources</p>
              <ul className="mt-3 space-y-2">
                {resourcesNavigation.map((item) => (
                  <li key={item.label}>
                    <ResourceNavigationLink item={item} placement="footer" className={linkClass} noteClassName="text-ink-foreground/75" />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={headingClass}>Explore</p>
              <ul className="mt-3 space-y-1">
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

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meant To Beam LLC, doing business as Alexis Beam Design.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="link-underline inline-flex min-h-11 items-center sm:min-h-0">Privacy Policy</Link>
            <span className="font-serif text-sm italic">Made thoughtfully, by Alexis.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
