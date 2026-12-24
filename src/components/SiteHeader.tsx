import { htmlLang, localePath, otherLocale, type Locale, type Route } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { HeaderScroll } from "./client/HeaderScroll";
import { LanguageSwitch } from "./client/LanguageSwitch";

export function SiteHeader({ locale, route }: { locale: Locale; route: Route }) {
  const t = getDictionary(locale);
  const home = localePath(locale);
  const target = otherLocale(locale);

  return (
    <>
      <a className="skip-link k-btn k-btn--primary k-btn--sm" href="#main">
        {t.nav.skip}
      </a>
      <HeaderScroll>
        <div className="container">
          <div className="site-header__bar">
            <a className="brand" href={home} aria-label={`Klaq: ${t.nav.home}`}>
              <img src="/home/icone.svg" alt="" width={32} height={32} />
              Klaq
            </a>
            <div className="site-header__actions">
              <LanguageSwitch
                href={localePath(target, route)}
                target={target}
                hreflang={htmlLang[target]}
                label={t.language.switchTo}
                short={t.language.short}
              />
              <a className="k-btn k-btn--primary k-btn--sm" href={home}>
                {t.nav.download}
              </a>
            </div>
          </div>
        </div>
      </HeaderScroll>
    </>
  );
}
