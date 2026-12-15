"use client";
import { basePath } from "../lib/basePath";
import { useLocale } from "../i18n/Locale";
import Image from "next/image";
import styles from "./Introduction.module.css";

export function Introduction() {
  const {
    copy: { introduction: t },
  } = useLocale();
  return (
    <section id="reading" className={styles.intro} aria-labelledby="approach">
      <div className={styles.spread} data-pin-lock="">
        <div className={styles.primary}>
          <Image unoptimized src={`${basePath}/media/cover.webp`} alt="" fill />
          <span>{t.cover}</span>
        </div>
        <figure>
          <Image
            unoptimized
            src={`${basePath}/media/house-01.webp`}
            alt={t.alt}
            fill
          />
          <figcaption>{t.second}</figcaption>
        </figure>
        <div className={styles.copy}>
          <p>{t.kicker}</p>
          <h2 id="approach">
            {t.firstLine} <em>{t.secondLine}</em>
          </h2>
          <dl>
            <div>
              <dt>{t.overhang}</dt>
              <dd>{t.overhangText}</dd>
            </div>
            <div>
              <dt>{t.canopy}</dt>
              <dd>{t.canopyText}</dd>
            </div>
            <div>
              <dt>{t.approach}</dt>
              <dd>{t.approachText}</dd>
            </div>
          </dl>
          <a href="#facades">
            {t.link} <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
    </section>
  );
}
