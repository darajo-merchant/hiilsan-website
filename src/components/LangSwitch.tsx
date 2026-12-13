import type { Locale } from "@/content/copy";
import type { PageKey } from "@/content/pages";
import { homeHref, pageHref } from "@/content/pages";

const langs: { code: Locale; short: string; name: string }[] = [
  { code: "en", short: "EN", name: "English" },
  { code: "so", short: "SO", name: "Soomaali" },
];

export function LangSwitch({ locale, current, compact = false }: { locale: Locale; current?: PageKey; compact?: boolean }) {
  return (
    <ul className={compact ? "lang lang--compact" : "lang"}>
      {langs.map((l) => (
        <li key={l.code}>
          <a
            href={current ? pageHref(l.code, current) : homeHref(l.code)}
            lang={l.code}
            hrefLang={l.code}
            aria-label={l.name}
            aria-current={l.code === locale ? "true" : undefined}
          >
            {compact ? l.short : l.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
