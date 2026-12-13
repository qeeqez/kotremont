import {StrictMode, startTransition} from "react";
import {hydrateRoot} from "react-dom/client";
import {StartClient} from "@tanstack/react-start/client";
import {loadClientLocale} from "virtual:paraglide-client-loader";
import {getLocale} from "./paraglide/runtime.js";

void loadClientLocale(getLocale()).then(() => {
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>
    );
  });
});
