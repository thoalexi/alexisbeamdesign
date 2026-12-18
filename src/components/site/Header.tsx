import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { clientPortalUrl, inquiryCopy, navLinks, resourceNavigationGroups, serviceNavigation } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeSelector } from "@/components/site/ThemeSelector";
import { ServiceNavigationLink } from "@/components/site/ServiceNavigationLink";
import { ResourceNavigationLink } from "@/components/site/ResourceNavigationLink";
import { AuditBanner } from "@/components/site/AuditBanner";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel } from "@/components/ui/dropdown-menu";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-serif text-3xl font-medium md:text-4xl", className)}>
      alexis beam design<span className="text-terracotta">.</span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const stylesHidden = scrolled && !open;
  const closeMobile = () => { setOpen(false); setServicesOpen(false); setResourcesOpen(false); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : "";
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !open) return;
      setOpen(false);
      setServicesOpen(false);
      setResourcesOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", escape); };
  }, [open]);

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "border-b bg-background/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <AuditBanner />
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 md:px-10 xl:h-16">
        <Link to="/" aria-label="alexis beam design." onClick={closeMobile}>
          <Wordmark />
        </Link>
        <div className="hidden items-center gap-5 xl:flex">
          <ul className="flex items-center gap-5 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                {l.id === "services" ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-auto rounded-none p-0 pb-0.5 font-normal text-foreground/80 hover:bg-transparent hover:text-foreground focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                        Services <ChevronDown aria-hidden="true" className="size-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" sideOffset={16} className="w-72 rounded-none border-foreground/15 bg-background p-2 text-foreground">
                      {serviceNavigation.map((item) => (
                        <DropdownMenuItem key={item.label} asChild className="cursor-pointer rounded-none px-3 py-3">
                          <ServiceNavigationLink item={item} />
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : l.id === "resources" ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-auto rounded-none p-0 pb-0.5 font-normal text-foreground/80 hover:bg-transparent hover:text-foreground focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                        Resources <ChevronDown aria-hidden="true" className="size-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" sideOffset={16} className="w-96 rounded-none border-foreground/15 bg-background p-2 text-foreground">
                      {resourceNavigationGroups.map((group, index) => (
                        <DropdownMenuGroup key={group.label} className={cn(index > 0 && "mt-1 border-t border-foreground/10 pt-1")}>
                          <DropdownMenuLabel className="eyebrow px-3 pb-2 pt-3 text-[10px] font-normal text-muted-foreground">
                            {group.label}
                          </DropdownMenuLabel>
                          {group.items.map((item) => (
                            <DropdownMenuItem key={item.label} asChild className="cursor-pointer rounded-none px-3 py-3 focus:bg-foreground focus:text-background">
                              <ResourceNavigationLink item={item} placement="header_navigation" className="group" noteClassName="group-data-[highlighted]:text-background" />
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : <Link to="/" hash={l.id} className="link-underline pb-0.5 text-foreground/80 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4">
                  {l.label}
                </Link>}
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="site-cta group h-auto rounded-none border-foreground bg-transparent px-5 py-2.5 font-normal shadow-none transition-colors duration-300 hover:bg-foreground hover:text-background">
          <Link
            to="/" hash="contact"
          >
            {inquiryCopy.navigationCta} <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          </Button>
        </div>
        <Button
          ref={menuButton}
          variant="ghost"
          type="button"
          className="relative flex h-11 w-11 items-center justify-center rounded-none hover:bg-transparent xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={cn("absolute h-px w-6 bg-foreground transition-transform duration-300", open ? "rotate-45" : "-translate-y-1.5")} />
          <span className={cn("absolute h-px w-6 bg-foreground transition-transform duration-300", open ? "-rotate-45" : "translate-y-1.5")} />
        </Button>
      </nav>
      {/* The styles row is an introduction: it steps aside once the visitor scrolls, and returns at the top or in the open menu. */}
      <div
        data-collapsed={stylesHidden}
        className={cn(
          "overflow-hidden transition-[height,visibility,border-color] duration-300 motion-reduce:transition-none",
          stylesHidden ? "invisible h-0 border-t-0" : "h-11 border-t",
          scrolled || open ? "" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-4 px-6 md:px-10">
          <ThemeSelector collapsed={stylesHidden} />
          <a href={clientPortalUrl} className="link-underline hidden min-h-11 items-center text-xs text-muted-foreground hover:text-foreground xl:inline-flex">Client Login</a>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-6.25rem-var(--audit-banner-height))] overflow-y-auto bg-background px-6 pb-10 pt-8 xl:hidden"
      >
        <ul className="space-y-2">
          {navLinks.map((l, i) => (
            <li key={l.id} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
              {l.id === "services" ? (
                <>
                  <Button variant="ghost" aria-label="Services" aria-expanded={servicesOpen} aria-controls="mobile-services" onClick={() => setServicesOpen((value) => !value)} className="flex h-auto w-full justify-start gap-4 rounded-none border-b px-0 py-4 font-serif text-4xl font-normal hover:bg-transparent hover:text-foreground">
                    <span className="eyebrow text-muted-foreground">01</span>
                    Services <ChevronDown aria-hidden="true" className={cn("ml-auto transition-transform", servicesOpen && "rotate-180")} />
                  </Button>
                  <ul id="mobile-services" hidden={!servicesOpen} className="space-y-1 border-b py-3 pl-8">
                    {serviceNavigation.map((item) => <li key={item.label}><ServiceNavigationLink item={item} onClick={closeMobile} className="block py-3 text-sm text-foreground/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" /></li>)}
                  </ul>
                </>
              ) : l.id === "resources" ? (
                <>
                  <Button variant="ghost" aria-label="Resources" aria-expanded={resourcesOpen} aria-controls="mobile-resources" onClick={() => setResourcesOpen((value) => !value)} className="flex h-auto w-full justify-start gap-4 rounded-none border-b px-0 py-4 font-serif text-4xl font-normal hover:bg-transparent hover:text-foreground">
                    <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                    Resources <ChevronDown aria-hidden="true" className={cn("ml-auto transition-transform", resourcesOpen && "rotate-180")} />
                  </Button>
                  <div id="mobile-resources" hidden={!resourcesOpen} className="space-y-5 border-b py-4 pl-8">
                    {resourceNavigationGroups.map((group) => (
                      <div key={group.label}>
                        <p className="eyebrow text-[10px] text-muted-foreground">{group.label}</p>
                        <ul className="mt-2 space-y-1">
                          {group.items.map((item) => <li key={item.label}><ResourceNavigationLink item={item} placement="mobile_navigation" onClick={closeMobile} className="block py-3 text-sm text-foreground/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" /></li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              ) : <Link to="/" hash={l.id} onClick={closeMobile} className="flex items-baseline gap-4 border-b py-4 font-serif text-4xl">
                <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                {l.label}
              </Link>}
            </li>
          ))}
        </ul>
        <Button asChild className="site-cta mt-10 flex h-auto w-full rounded-none bg-foreground py-4 font-normal text-background hover:bg-accent">
        <Link
          to="/" hash="contact"
          onClick={closeMobile}
        >
          {inquiryCopy.navigationCta} →
        </Link>
        </Button>
        <a href={clientPortalUrl} onClick={closeMobile} className="mt-4 flex min-h-11 items-center justify-center text-sm text-muted-foreground hover:text-foreground">Client Login</a>
      </div>
    </header>
  );
}
