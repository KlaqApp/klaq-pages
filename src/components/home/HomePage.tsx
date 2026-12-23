import { site } from "@/config/site";
import { getDictionary } from "@/i18n";
import { htmlLang, localePath, otherLocale, type Locale } from "@/i18n/config";
import { AppleIcon, PlayStoreIcon } from "../icons";
import { HomeClient, HomeLanguage } from "./HomeClient";

/**
 * Both links are always in the HTML; the class set before paint (HomeDocument) picks what shows:
 * iPhone gets the App Store button, Android gets the beta, computers get both. The other
 * platform stays as a small link below, so it can still be opened, copied or shared.
 */
function Stores({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;
  // Until there is a Google Play link, Android goes to the beta panel. #beta is a real, shareable address.
  const android = site.playStoreUrl ? { href: site.playStoreUrl, label: t.playStore } : { href: "#beta", label: t.android };
  return (
    <div className="store-block">
      <div className="stores">
        <a className="store store--ios" href={site.appStoreUrl[locale]}>
          <AppleIcon width={22} height={22} />
          <span>{t.appStore}</span>
        </a>
        <a className="store store--android" href={android.href}>
          <PlayStoreIcon width={20} height={20} />
          <span>{android.label}</span>
        </a>
      </div>
      <p className="store-other store-other--android">
        {t.otherAndroid} <a href={android.href}>{android.label}</a>
      </p>
      <p className="store-other store-other--ios">
        {t.otherIos} <a href={site.appStoreUrl[locale]}>{t.appStore}</a>
      </p>
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.home;
  const target = otherLocale(locale);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(d.beta.emailSubject)}&body=${encodeURIComponent(d.beta.emailBody)}`;

  return (
    <>
      <a className="skip" href="#topo">{d.nav.skip}</a>
      <div className="ambient" aria-hidden="true" />
      <div className="stage" id="stage" aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#topo" aria-label={`Klaq, ${d.nav.home}`}>
          <img src="/home/icone.svg" alt="" width={34} height={34} />
          <span>Klaq</span>
        </a>
        <div className="nav-right">
          <HomeLanguage href={localePath(target)} target={target} hrefLang={htmlLang[target]} label={d.language.switchTo} />
          <a className="nav-beta nav-ios" href={site.appStoreUrl[locale]}>{d.nav.download}</a>
          <a className="nav-beta nav-android" href={site.playStoreUrl || "#beta"}>{site.playStoreUrl ? d.nav.download : t.android}</a>
        </div>
      </header>
      <main id="topo">
        <section className="scene hero on" data-ctx="screen"><div className="pin"><div className="text">
          <h1>{t.hero.title}</h1>
          <div className="hero-row">
            <p>{t.hero.text}</p>
            <Stores locale={locale} />
            <button className="act" type="button" id="shake" data-motion={t.hero.motion}>{t.hero.shake}</button>
          </div>
        </div></div></section>
        {t.scenes.map((s) => (
          <section key={s.title} className={`scene ${s.className}`} data-ctx={s.context}><div className="pin"><div className="text">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div></div></section>
        ))}
        <section className="scene final" data-ctx="screen"><div className="pin"><div className="text">
          <h2>{t.final.title}</h2>
          <p>{t.final.text}</p>
          <Stores locale={locale} />
        </div></div></section>
      </main>
      <div className="after">
        <footer>
          <nav className="foot-links" aria-label={d.footer.legal}>
            <a href={localePath(locale, "/support/")}>{d.footer.support}</a>
            <a href={localePath(locale, "/privacy/")}>{d.footer.privacy}</a>
            <a href={localePath(locale, "/terms-and-conditions/")}>{d.footer.terms}</a>
            <a href={localePath(locale, "/delete-account/")}>{d.footer.deleteAccount}</a>
          </nav>
          <div className="tmdb">
            <img src="/home/tmdb.svg" alt="TMDB" width={61} height={44} />
            <p>{t.credits}</p>
          </div>
        </footer>
      </div>
      <dialog className="beta" id="beta" aria-labelledby="beta-title">
        <button className="close" type="button" data-close-beta aria-label={d.beta.close}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
        <h2 id="beta-title">{d.beta.title}</h2>
        <p className="beta-line">{d.beta.text}</p>
        {site.betaFormUrl ? (
          <a className="store" href={site.betaFormUrl} target="_blank" rel="noopener noreferrer">{d.beta.formCta}</a>
        ) : (
          <>
            <a className="store" href={mailto}>{d.beta.emailCta}</a>
            <p className="beta-alt">{d.beta.alternative} <a href={mailto}>{site.email}</a></p>
          </>
        )}
      </dialog>
      <HomeClient />
    </>
  );
}
