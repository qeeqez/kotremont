// src/routes/__root.tsx
import {brandAssets, logoPath, palette, paletteCss} from "@/config/brand";
import type {ReactNode} from "react";
import {Outlet, createRootRoute, HeadContent, Scripts, useMatches} from "@tanstack/react-router";
import {TanStackDevtools} from "@tanstack/react-devtools";
import {TanStackRouterDevtoolsPanel} from "@tanstack/react-router-devtools";
import {getOgLocaleAlternates, serializeJsonLd} from "@/lib/seo";
import {getBusinessStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";
import {getLocale, getTextDirection, localizeHref} from "../paraglide/runtime.js";
import appCss from "../index.css?url";

import {Layout} from "../components/Layout";
import {NotFound} from "../components/NotFound";

export const Route = createRootRoute({
  head: () => ({
    styles: [{children: paletteCss}],
    meta: [
      {
        charSet: "utf-8",
      },
      {name: "theme-color", content: palette.white},
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {title: m.seo_home_title()},
      {name: "description", content: m.seo_home_description()},
      {name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1"},
    ],
    links: [
      {rel: "stylesheet", href: appCss},
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: brandAssets.touchIcon,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "512x512",
        href: brandAssets.icon,
      },
      {
        rel: "manifest",
        href: localizeHref("/manifest.json"),
      },
      {rel: "icon", href: brandAssets.favicon},
      {rel: "icon", type: "image/svg+xml", href: logoPath},
    ],
    scripts: import.meta.env.SSR ? [{type: "application/ld+json", children: serializeJsonLd(getBusinessStructuredData())}] : [],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <RootDocument>
      <Layout>
        <Outlet />
      </Layout>
      {import.meta.env.DEV && (
        <TanStackDevtools
          plugins={[
            {
              name: "TanStack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      )}
    </RootDocument>
  );
}

function RootDocument({children}: Readonly<{children: ReactNode}>) {
  const matches = useMatches();
  const isNotFound = matches.some((match) => match.status === "notFound" || match.routeId === "/$");
  const locale = getLocale();
  const ogAlternates = !import.meta.env.SSR || isNotFound ? [] : getOgLocaleAlternates(locale);

  return (
    <html lang={locale} dir={getTextDirection()}>
      <head>
        <HeadContent />
        {import.meta.env.SSR &&
          ogAlternates.map((alternate) => <meta key={alternate} property="og:locale:alternate" content={alternate} />)}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
