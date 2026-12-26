import type { Copy, Locale } from "@/content/copy";
import { APP_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/content/copy";
import { LangSwitch } from "./LangSwitch";
import { SocialLinks } from "./SocialLinks";
import { pageHref, pages } from "@/content/pages";
import type { PageKey } from "@/content/pages";

export function Footer({ t, locale, current }: { t: Copy; locale: Locale; current?: PageKey }) {
  const year = 2026;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/hiilsan-logo-light.svg" alt="Hiilsan" width={128} height={32} />
            <p>{t.footer.tagline}</p>
            <SocialLinks locale={locale} />
          </div>
          <nav className="footer__cols" aria-label={t.footer.product}>
            <div>
              <h2 className="footer__h">{t.footer.product}</h2>
              <ul>
                <li><a href={pageHref(locale, "how")}>{t.nav.story}</a></li>
                <li><a href={pageHref(locale, "features")}>{t.nav.features}</a></li>
                <li><a href={pageHref(locale, "businesses")}>{t.nav.businesses}</a></li>
                <li><a href={pageHref(locale, "pricing")}>{t.nav.pricing}</a></li>
                <li><a href={pageHref(locale, "faq")}>{t.nav.faq}</a></li>
              </ul>
            </div>
            <div>
              <h2 className="footer__h">{t.footer.company}</h2>
              <ul>
                <li><a href={pageHref(locale, "about")}>{t.nav.about}</a></li>
                <li><a href={pageHref(locale, "contact")}>{t.nav.contact}</a></li>
                <li><a href={t.links.demo}>{t.nav.demo}</a></li>
                <li><a href={t.links.login}>{t.nav.signIn}</a></li>
                <li><a href={`mailto:${t.footer.email}`}>{t.footer.email}</a></li>
                <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" dir="ltr">WhatsApp {WHATSAPP_DISPLAY}</a></li>
              </ul>
            </div>
            <div>
              <h2 className="footer__h">{t.footer.support}</h2>
              <ul>
                <li><a href={`${APP_URL}/help?lang=${locale}`}>{pages[locale].trust.see.help.label}</a></li>
                <li><a href={`${APP_URL}/whats-new?lang=${locale}`}>{pages[locale].trust.see.news.label}</a></li>
                <li><a href={pageHref(locale, "status")}>{pages[locale].status.title}</a></li>
                <li><a href={pageHref(locale, "trust")}>{pages[locale].trust.metaTitle}</a></li>
              </ul>
            </div>
            <div>
              <h2 className="footer__h">{t.footer.legal}</h2>
              <ul>
                <li><a href="/privacy/">{t.footer.privacy}</a></li>
                <li><a href="/terms/">{t.footer.terms}</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <p>
            &copy; {year} {t.footer.rights}
          </p>
          <div className="footer__lang">
            <span>{t.footer.language}</span>
            <LangSwitch locale={locale} current={current} />
          </div>
        </div>
      </div>
    </footer>
  );
}
