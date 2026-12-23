import type { ReactNode } from "react";
import { htmlLang, LOCALE_STORAGE_KEY, localePath, type Locale } from "@/i18n/config";
import "@fontsource-variable/archivo/wdth.css";
import "./home.css";

/**
 * Runs before paint: marks the visitor's platform, which decides the store button (Android first,
 * because Android browsers can also report a Mac platform; iPadOS reports a Mac with touch)
 * and, on the English home only, sends Portuguese browsers to /pt-br/ unless the visitor picked a
 * language or came from another page of the site.
 */
function bootScript(locale: Locale) {
  const redirect =
    locale === "en"
      ? `if(location.pathname==="/"&&document.referrer.indexOf(location.origin)!==0&&!localStorage.getItem("${LOCALE_STORAGE_KEY}")&&/^pt\\b/i.test(navigator.language||""))location.replace("${localePath("pt-br")}"+location.hash);`
      : "";
  return `(function(){var u=navigator.userAgent,o=/Android/i.test(u)?"android":/iPhone|iPad|iPod/.test(u)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?"ios":"";if(o)document.documentElement.classList.add(o);try{${redirect}}catch(e){}})();`;
}

/** The home has its own document so the legal pages' styles never reach it, and vice versa. */
export function HomeDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} data-context="screen" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript(locale) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
