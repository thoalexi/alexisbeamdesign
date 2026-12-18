import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScriptOnce,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { getAnalyticsId } from "../lib/analytics.functions";
import { initAnalytics } from "../lib/analytics";
import { captureAttribution } from "../lib/attribution";
import { shouldSendAnalyticsEvents } from "../lib/analytics-env";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { Footer } from "@/components/site/Footer";
import { themeBootstrap } from "@/data/themes";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Alexis Beam | Web Design & Digital Solutions" },
      { name: "author", content: "Alexis Beam" },
      { property: "og:site_name", content: "Alexis Beam" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#F8F6F1" },
      {
        name: "google-site-verification",
        content: "1ThUa9zszvREL3lvx8p3dCjvlbnJX657qom5ft72mMo",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="classic" suppressHydrationWarning>
      <head>
        <ScriptOnce>{themeBootstrap}</ScriptOnce>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <img height="1" width="1" style={{ display: "none" }} alt="" src="https://www.facebook.com/tr?id=966964635872874&ev=PageView&noscript=1" />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const META_PIXEL_ID = "966964635872874";

function initMetaPixel() {
  const w = window as unknown as { fbq?: ((...a: unknown[]) => void) & Record<string, unknown>; _fbq?: unknown };
  if (w.fbq) return;
  const n = function (...args: unknown[]) {
    const self = n as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
    if (self.callMethod) self.callMethod(...args);
    else self.queue.push(args);
  } as unknown as ((...a: unknown[]) => void) & Record<string, unknown>;
  w.fbq = n;
  if (!w._fbq) w._fbq = n;
  n["push"] = n;
  n["loaded"] = true;
  n["version"] = "2.0";
  n["queue"] = [];
  const t = document.createElement("script");
  t.async = true;
  t.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(t);
  w.fbq("init", META_PIXEL_ID);
  w.fbq("track", "PageView");
}

const GTM_ID = "GTM-WTCXTJHP";

function initGoogleTagManager() {
  const w = window as unknown as { dataLayer?: unknown[] };
  if (document.getElementById("gtm-script")) return;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const t = document.createElement("script");
  t.id = "gtm-script";
  t.async = true;
  t.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(t);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    captureAttribution();
    // Preview and local development never send production marketing or analytics
    // events; see src/lib/analytics-env.ts for the explicit debug opt-in.
    if (!shouldSendAnalyticsEvents(window.location.hostname)) return;
    initMetaPixel();
    initGoogleTagManager();
    getAnalyticsId()
      .then((id) => id && initAnalytics(id))
      .catch(() => {});
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <ThemeProvider><Outlet /><Footer /></ThemeProvider>
    </QueryClientProvider>
  );
}
