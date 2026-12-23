import type { ReactNode } from "react";
import { htmlLang, type Locale } from "@/i18n/config";
import { RevealObserver } from "./client/RevealObserver";
import "@/dsm/tokens.css";
import "@/dsm/bundle.css";
import "@/app/globals.css";

/** Document of the support, legal and 404 pages. The class lets the reveal animations start before paint. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>
        <div className="ambient k-ambient" aria-hidden />
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
