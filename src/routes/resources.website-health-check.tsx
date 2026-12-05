import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Assessment } from "@/components/assessment/Assessment";
import { AssessmentProvider } from "@/components/assessment/AssessmentProvider";
import { AssessmentResults } from "@/components/assessment/AssessmentResults";
import { healthCheck as page } from "@/data/resources";
import { websiteHealthCheck } from "@/data/website-health-check";
import headshot from "@/assets/alexis-headshot.png.asset.json";

const HOME_URL = "https://alexisbeamdesign.com/";

export const Route = createFileRoute("/resources/website-health-check")({
  head: () => ({
    meta: [
      { title: page.metaTitle },
      { name: "description", content: page.metaDescription },
      { property: "og:title", content: page.metaTitle },
      { property: "og:description", content: page.metaDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: page.url },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: page.metaTitle },
      { name: "twitter:description", content: page.metaDescription },
    ],
    links: [{ rel: "canonical", href: page.url }],
    scripts: [
      {
        type: "application/ld+json",
        // datePublished is added once the publish date is known; an invalid date would fail validation.
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.hero.title,
          description: page.metaDescription,
          mainEntityOfPage: page.url,
          author: { "@type": "Person", name: "Alexis Beam", url: HOME_URL },
          publisher: { "@type": "Organization", name: "Alexis Beam Design", url: HOME_URL },
        }),
      },
      {
        type: "application/ld+json",
        // "Resources" has no page of its own yet, so the trail lists only pages that exist.
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: HOME_URL },
            { "@type": "ListItem", position: 2, name: "Website Health Check", item: page.url },
          ],
        }),
      },
    ],
  }),
  component: HealthCheckPage,
});

const column = "mx-auto max-w-[40rem]";
const prose = "space-y-5 text-lg leading-relaxed text-foreground/85";
const heading = "font-serif text-3xl leading-tight md:text-[2.5rem]";
const textLink =
  "text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:decoration-foreground";

/** A numbered article section with a thin rule; numbers follow page order so later rounds keep them. */
function Section({ id, number, children, labelledBy }: { id: string; number: number; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="px-6 md:px-10">
      <div className={`${column} border-t border-foreground/20 pb-16 pt-6 md:pb-20`}>
        <p aria-hidden="true" className="eyebrow mb-8 text-muted-foreground print:hidden">§ {String(number).padStart(2, "0")}</p>
        {children}
      </div>
    </section>
  );
}

/** Visible placeholder for a part built in a later round. */
function Slot({ id, number, label }: { id: string; number: number; label: string }) {
  return (
    <Section id={id} number={number}>
      <p className="border border-dashed border-foreground/40 px-5 py-8 text-center text-sm text-muted-foreground">{label}</p>
    </Section>
  );
}

function HealthCheckPage() {
  const [home, resources, current] = page.breadcrumb;
  return (
    <>
      <Header />
      <main id="main">
        <article>
          <header className="personality-hero relative overflow-hidden px-6 pb-16 pt-44 md:px-10 md:pb-20 md:pt-52">
            <div className={column}>
              <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <li><Link to="/" className={textLink}>{home}</Link></li>
                  <li aria-hidden="true">/</li>
                  <li>{resources}</li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-foreground">{current}</li>
                </ol>
              </nav>
              <p className="eyebrow mt-10 flex items-center gap-4 text-muted-foreground">
                <span className="h-px w-10 shrink-0 bg-accent" aria-hidden="true" />
                {page.hero.eyebrow}
              </p>
              <h1 className="editorial-page-title mt-6">{page.hero.title}</h1>
              <p className="mt-6 font-serif text-2xl italic leading-snug text-muted-foreground md:text-3xl">{page.hero.subtitle}</p>
              <ul className="mt-8 flex flex-col gap-1 border-y border-foreground/15 py-4 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
                {page.hero.meta.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
                <a
                  href={page.hero.primary.href}
                  className="site-cta group inline-flex min-h-12 items-center justify-center gap-3 bg-foreground px-7 py-4 text-sm text-background transition-colors duration-300 hover:bg-accent"
                >
                  {page.hero.primary.label} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                </a>
                <a href={page.hero.secondary.href} className={`${textLink} inline-flex min-h-11 items-center text-sm`}>
                  {page.hero.secondary.label}
                </a>
              </div>
            </div>
          </header>

          <Section id="introduction" number={1}>
            <div className={prose}>
              {page.introduction.map((p, i) => (
                <p key={p} className={i === 0 ? "font-serif text-2xl leading-snug text-foreground md:text-3xl" : undefined}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="how-it-works" number={2} labelledBy="how-it-works-heading">
            <h2 id="how-it-works-heading" className={heading}>{page.friction.heading}</h2>
            <div className={`${prose} mt-8`}>
              {page.friction.lead.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ol className="mt-10 border-t border-foreground/15">
              {page.friction.dimensions.map((item, i) => (
                <li key={item.name} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 border-b border-foreground/15 py-6 sm:grid-cols-[5rem_minmax(0,1fr)]">
                  <span aria-hidden="true" className="font-serif text-4xl font-light leading-none text-accent sm:text-5xl">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight">{item.name}</h3>
                    <p className="mt-2 text-base leading-relaxed text-foreground/85">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={`${prose} mt-10`}>
              {page.friction.closing.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>

          <Slot id="ab-demo" number={3} label={page.slots.abDemo} />

          <Section id="before-you-begin" number={4} labelledBy="before-you-begin-heading">
            <h2 id="before-you-begin-heading" className={heading}>{page.before.heading}</h2>
            <ul className="mt-8 space-y-4 text-lg leading-relaxed text-foreground/85">
              {page.before.steps.map((step) => (
                <li key={step} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-12 font-serif text-2xl leading-tight">{page.before.answersHeading}</h3>
            <dl className="mt-5 border-t border-foreground/15 text-lg leading-relaxed">
              {page.before.answers.map((answer) => (
                <div key={answer.term} className="flex flex-col gap-x-4 border-b border-foreground/15 py-3 sm:flex-row">
                  <dt className="shrink-0 font-medium text-foreground sm:w-28">{answer.term}</dt>
                  <dd className="text-foreground/85">{answer.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">{page.before.note}</p>
          </Section>

          <AssessmentProvider config={websiteHealthCheck}>
            <Section id="assessment" number={5} labelledBy="assessment-heading">
              <Assessment headingId="assessment-heading" />
            </Section>
            <Section id="results" number={6} labelledBy="results-heading">
              <AssessmentResults headingId="results-heading" assessmentId="assessment" />
            </Section>
          </AssessmentProvider>
          <Slot id="email-signup" number={7} label={page.slots.emailSignup} />

          <Section id="limitations" number={8} labelledBy="limitations-heading">
            <h2 id="limitations-heading" className={heading}>{page.limitations.heading}</h2>
            <div className={`${prose} mt-8`}>
              {page.limitations.text.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>
          {/* Printed with the results only; styles.css shows it when a report is on the page. */}
          <p className="print-only hidden px-6 md:px-10">
            {page.diagnosis.printLabel} {page.diagnosis.primary.href}
          </p>

          <section id="website-diagnosis" aria-labelledby="website-diagnosis-heading" className="border-y border-foreground/15 bg-secondary px-6 py-16 text-secondary-foreground md:px-10 md:py-24">
            <div className={column}>
              <p aria-hidden="true" className="eyebrow mb-8 text-muted-foreground">§ 09</p>
              <h2 id="website-diagnosis-heading" className={heading}>{page.diagnosis.heading}</h2>
              <div className={`${prose} mt-8`}>
                {page.diagnosis.text.map((p) => <p key={p}>{p}</p>)}
              </div>
              <h3 className="mt-10 font-serif text-2xl leading-tight">{page.diagnosis.receiveHeading}</h3>
              <ul className="mt-5 space-y-3 text-lg leading-relaxed text-foreground/85">
                {page.diagnosis.receive.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={`${prose} mt-10`}>
                {page.diagnosis.closing.map((p) => <p key={p}>{p}</p>)}
              </div>
              <dl className="mt-10 border-t border-foreground/20 text-lg leading-relaxed">
                {page.diagnosis.facts.map((fact) => (
                  <div key={fact.term} className="flex flex-col gap-x-4 border-b border-foreground/20 py-3 sm:flex-row">
                    <dt className="shrink-0 font-medium sm:w-28">{fact.term}</dt>
                    <dd className="text-foreground/85">{fact.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
                <a
                  href={page.diagnosis.primary.href}
                  data-cta={page.diagnosis.primary.cta}
                  className="site-cta group inline-flex min-h-12 items-center justify-center gap-3 bg-foreground px-7 py-4 text-sm text-background transition-colors duration-300 hover:bg-accent"
                >
                  {page.diagnosis.primary.label} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <Link to="/" className={`${textLink} inline-flex min-h-11 items-center text-sm`}>{page.diagnosis.secondary.label}</Link>
              </div>
            </div>
          </section>

          <section id="author" aria-labelledby="author-heading" className="px-6 md:px-10">
            <div className={`${column} pb-16 pt-16 md:pb-20 md:pt-20`}>
              <p aria-hidden="true" className="eyebrow mb-8 text-muted-foreground">§ 10</p>
              <div className="grid gap-6 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8">
                <img
                  src={headshot.url}
                  alt="Portrait of Alexis Beam"
                  width={890}
                  height={1168}
                  loading="lazy"
                  className="aspect-[4/5] w-28 object-cover object-top"
                />
                <div>
                  <h2 id="author-heading" className="font-serif text-2xl leading-tight md:text-3xl">
                    <Link to="/" hash="about" className={textLink}>{page.author.heading}</Link>
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/85">
                    {page.author.text.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Section id="further-reading" number={11} labelledBy="further-reading-heading">
            <h2 id="further-reading-heading" className={heading}>{page.furtherReading.heading}</h2>
            <p className="mt-8 text-lg leading-relaxed text-foreground/85">{page.furtherReading.intro}</p>
            <div className="mt-10 border-t border-foreground/15">
              {page.furtherReading.groups.map((group) => (
                <div key={group.topic} className="grid gap-x-8 gap-y-3 border-b border-foreground/15 py-6 sm:grid-cols-[11rem_minmax(0,1fr)]">
                  <h3 className="eyebrow pt-1 text-muted-foreground">{group.topic}</h3>
                  <ul className="space-y-4 text-base leading-relaxed">
                    {group.references.map((ref) => (
                      <li key={ref.href} className="text-muted-foreground">
                        <a href={ref.href} target="_blank" rel="noopener" className={textLink}>{ref.title}</a>
                        <span className="block">
                          {ref.authors}
                          {ref.journal ? <>, <em>{ref.journal}</em></> : null}
                          {ref.detail ? <>{ref.journal ? " " : ", "}{ref.detail}</> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        </article>
      </main>
      <footer className="bg-ink px-6 py-10 text-ink-foreground md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-ink-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Alexis Beam. All rights reserved.</p>
          <p className="flex gap-6">
            <Link to="/" className="link-underline">Home</Link>
            <Link to="/privacy-policy" className="link-underline">Privacy Policy</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
