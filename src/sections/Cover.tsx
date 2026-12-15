"use client";
import { basePath } from "../lib/basePath";
import { residences } from "../features/explorer/selection";
import { interiors } from "../features/gallery/interiors";
import { useLocale } from "../i18n/Locale";
import Image from "next/image";
import styles from "./Cover.module.css";

export function Cover() {
  const {
    copy: { cover: t },
  } = useLocale();
  return (
    <section className={styles.cover} aria-labelledby="title">
      <div className={styles.depth}>
        <div className={styles.scene}>
          <Image
            src={`${basePath}/media/cover.webp`}
            alt={t.alt}
            fill
            unoptimized
            preload
          />
          <h1 id="title" className={styles.title}>
            <span>{t.title}</span>
          </h1>
          <div aria-hidden="true" className={styles.facade} />
        </div>
      </div>
      <div className={styles.caption}>
        <div>
          <p>{t.journal}</p>
          <p>{t.lead}</p>
        </div>
        <a href="#reading">
          <Image
            unoptimized
            src={`${basePath}/media/house-01.webp`}
            alt=""
            width={100}
            height={100}
          />
          <span>
            {t.start}{" "}
            <small>
              {residences.length} {t.facades} · {interiors.length} {t.interiors}
            </small>
          </span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
