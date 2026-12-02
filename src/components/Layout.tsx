import type {ReactNode} from "react";
import {Footer} from "@/components/layout/Footer";
import {Header} from "@/components/layout/Header";

export function Layout({children}: {children: ReactNode}) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
