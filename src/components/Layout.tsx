import type {ReactNode} from "react";
import {Footer} from "@/components/layout/Footer";
import {Header} from "@/components/layout/Header";
import {m} from "@/paraglide/messages.js";

export function Layout({children}: {children: ReactNode}) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        {m.layout_skip_link()}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
