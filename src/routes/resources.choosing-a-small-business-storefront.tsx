import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { storefrontGuide as article, type ArticleLink } from "@/data/resources";

export const Route = createFileRoute("/resources/choosing-a-small-business-storefront")({
  head: () => ({
    meta: [
      { title: article.metaTitle },
      { name: "description", content: article.metaDescription },
      { property: "og:title", content: article.metaTitle },
      { property: "og:description", content: article.metaDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: article.url },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: article.metaTitle },
      { name: "twitter:description", content: article.metaDescription },
    ],
    links: [{ rel: "canonical", href: article.url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.metaDescription,
          mainEntityOfPage: article.url,
          author: { "@type": "Person", name: "Alexis Beam", url: "https://alexisbeamdesign.com/" },
          publisher: { "@type": "Organization", name: "Alexis Beam Design", url: "https://alexisbeamdesign.com/" },
        }),
      },
    ],
  }),
  component: StorefrontGuide,
});

/** Splits a paragraph around its linked phrases, in the order they appear. */
function linkedText(text: string, links: readonly ArticleLink[] = []) {
  const parts: ReactNode[] = [];
  let rest = text;
  for (const link of [...links].sort((a, b) => text.indexOf(a.text) - text.indexOf(b.text))) {
    const at = rest.indexOf(link.text);
    if (at < 0) continue;
    parts.push(rest.slice(0, at));
    parts.push(
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:text-accent"
      >
        {link.text}
      </a>,
    );
    rest = rest.slice(at + link.text.length);
  }
  parts.push(rest);
  return parts;
}

function StorefrontGuide() {
  return (
    <>
      <Header />
      <main id="main">
        <article>
          <header className="personality-hero px-6 pb-16 pt-44 md:px-10 md:pb-20 md:pt-52">
            <div className="mx-auto max-w-3xl">
              <p className="eyebrow flex items-center gap-4 text-accent">
                <span className="h-px w-10 bg-accent" aria-hidden="true" />
                {article.eyebrow}
              </p>
              <h1 className="editorial-page-title mt-6">{article.title}</h1>
              <p className="mt-6 font-serif text-2xl italic leading-snug text-muted-foreground md:text-3xl">{article.subtitle}</p>
              <p className="eyebrow mt-8 text-muted-foreground">{article.byline}</p>
            </div>
          </header>

          <div className="px-6 pb-24 md:px-10 md:pb-32">
            <div className="mx-auto max-w-3xl space-y-12">
              <div className="space-y-5 text-lg leading-relaxed text-foreground">
                {article.intro.map((p) => <p key={p}>{p}</p>)}
              </div>

              {article.sections.map((section) => (
                <section key={section.heading} className="border-t pt-10">
                  <h2 className="font-serif text-3xl leading-tight md:text-4xl">{section.heading}</h2>
                  <div className="editorial-body mt-5 space-y-4 text-muted-foreground">
                    {section.blocks.map((block) =>
                      block.type === "paragraph" ? (
                        <p key={block.text}>{linkedText(block.text, block.links)}</p>
                      ) : (
                        <ul key={section.heading} className="space-y-4">
                          {block.items.map((item) => (
                            <li key={item.term} className="flex gap-4 border-b border-foreground/10 pb-4">
                              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                              <span>
                                <strong className="font-medium text-foreground">{item.term}</strong> — {item.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </section>
              ))}

              <div className="border border-foreground/15 p-8 md:p-10">
                <p className="text-lg leading-relaxed">{article.closing}</p>
                <a
                  href={article.cta.href}
                  className="site-cta group mt-8 inline-flex min-h-12 items-center justify-center gap-3 bg-foreground px-7 py-4 text-sm text-background transition-colors duration-300 hover:bg-accent"
                >
                  {article.cta.label} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </div>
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
