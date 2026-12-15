"use client";

import { basePath } from "../../lib/basePath";
import { Surface } from "./Surface";
import { useLocale } from "../../i18n/Locale";
import Image from "next/image";
import { usePinProgress } from "../../components/usePinProgress";
import styles from "./Study.module.css";

export function Study() {
  const {
    copy: { study: t },
  } = useLocale();
  const study = usePinProgress<HTMLElement>(0.48);
  return (
    <section
      ref={study}
      id="study"
      aria-labelledby="study-title"
      className={styles.study}
    >
      <div className={styles.exhibit}>
        <div className={styles.stage} data-framing="">
          <Image
            unoptimized
            width={1800}
            height={900}
            src={`${basePath}/pavilion.webp`}
            alt={t.alt}
          />
          <Surface />
        </div>
        <div className={styles.cue}>
          <span>{t.mouse}</span>
          <span>{t.touch}</span>
        </div>
        <header>
          <h2 id="study-title">
            {t.title} <span>{t.continuation}</span>
          </h2>
          <p>{t.lead}</p>
        </header>
        <div className={styles.notes}>
          <article>
            <h3>{t.form}</h3>
            <p>{t.formText}</p>
          </article>
          <article>
            <h3>{t.layers}</h3>
            <p>{t.layersText}</p>
          </article>
          <article>
            <h3>{t.rhythm}</h3>
            <p>{t.rhythmText}</p>
          </article>
          <article>
            <h3>{t.trace}</h3>
            <p>{t.traceText}</p>
          </article>
        </div>
        <a href="#credits" className={styles.next}>
          {t.credits} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
