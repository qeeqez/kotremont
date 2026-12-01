// src/routes/__root.tsx
import type {ReactNode} from "react";
import {Outlet, createRootRoute, HeadContent, Scripts} from "@tanstack/react-router";
import {TanStackDevtools} from "@tanstack/react-devtools";
import {TanStackRouterDevtoolsPanel} from "@tanstack/react-router-devtools";
import appCss from "../index.css?url";

import {NotFound} from "../components/NotFound";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Ремонт квартир, офисов и домов в Анталии | KotRemont",
      },
      {
        name: "description",
        content:
          "Профессиональный ремонт и строительство в Анталии: электрика, сантехника, отделка, малярные работы. Русскоговорящие мастера, гарантия качества.",
      },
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
        sizes: "32x32",
        href: "/icon.png",
      },
      {
        rel: "manifest",
        href: "/manifest.json",
        color: "#f9e11b",
      },
      {rel: "icon", href: "/favicon.ico"},
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
      <TanStackDevtools
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </RootDocument>
  );
}

function RootDocument({children}: Readonly<{children: ReactNode}>) {
  return (
    <html lang="ru">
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
