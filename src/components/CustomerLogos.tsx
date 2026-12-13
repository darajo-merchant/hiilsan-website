import type { Locale } from "@/content/copy";
import { customerLogos } from "@/content/customer-logos";
import styles from "./CustomerLogos.module.css";

export function CustomerLogos({ locale }: { locale: Locale }) {
  const mode = process.env.HIILSAN_CUSTOMER_LOGOS;
  if (mode !== "preview" && mode !== "live") return null;
  const logos = mode === "live" ? customerLogos.filter((logo) => !logo.sample) : customerLogos;
  if (!logos.length) return null;
  const hasSamples = logos.some((logo) => logo.sample);
  const title = hasSamples
    ? { en: "Customer logos · design preview", so: "Astaamaha macaamiisha · tusaale" }
    : { en: "Businesses using Hiilsan", so: "Ganacsiyada isticmaala Hiilsan" };

  return (
    <section id="customers" className={styles.section} aria-labelledby="customers-title">
      <div className="container">
        <h2 id="customers-title" className={styles.title}>
          {title[locale]}
        </h2>
        <ul className={styles.grid} role="list" data-stagger>
          {logos.map(({ name, src }) => (
            <li key={name} className={styles.tile}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={name} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
