import {createRouter} from "@tanstack/react-router";

// Import the generated route tree
import {routeTree} from "./routeTree.gen";
import {deLocalizeUrl, localizeUrl} from "./paraglide/runtime.js";

// Create a new router instance
export const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {},

    scrollRestoration: true,
    defaultPreload: "intent",
    // Routes only load static client data, so keep preloaded matches fresh
    // instead of re-running loaders on repeated hovers and navigation.
    defaultPreloadStaleTime: 30_000,
    rewrite: {
      input: ({url}) => deLocalizeUrl(url),
      output: ({url}) => {
        const localized = localizeUrl(url);
        if (localized.pathname.length > 1) {
          localized.pathname = localized.pathname.replace(/\/+$/, "") || "/";
        }
        return localized;
      },
    },
  });

  return router;
};
