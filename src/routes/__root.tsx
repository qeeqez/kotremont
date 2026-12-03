// src/routes/__root.tsx
import type {ReactNode} from "react";
import {Outlet, createRootRoute, HeadContent, Scripts} from "@tanstack/react-router";
import {TanStackDevtools} from "@tanstack/react-devtools";
import {TanStackRouterDevtoolsPanel} from "@tanstack/react-router-devtools";
import {serializeJsonLd} from "@/lib/seo";
import {getBusinessStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";
import {getLocale, getTextDirection, localizeHref} from "../paraglide/runtime.js";
import appCss from "../index.css?url";

import {Layout} from "../components/Layout";
import {NotFound} from "../components/NotFound";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {name: "theme-color", content: "#fbfaf7"},
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {title: m.seo_home_title()},
      {name: "description", content: m.seo_home_description()},
      {name: "robots", content: "index,follow"},
    ],
    links: [
      {rel: "stylesheet", href: appCss},
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "512x512",
        href: "/icon.png",
      },
      {
        rel: "manifest",
        href: localizeHref("/manifest.json"),
      },
      {rel: "icon", href: "/favicon.ico"},
    ],
    scripts: [{type: "application/ld+json", children: serializeJsonLd(getBusinessStructuredData())}],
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
  return (
    <html lang={getLocale()} dir={getTextDirection()}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
