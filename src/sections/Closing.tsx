"use client";
import { imageSet } from "../lib/imageDelivery";
import { basePath } from "../lib/basePath";
import { useLocale } from "../i18n/Locale";
import Image from "next/image";
import { usePinProgress } from "../components/usePinProgress";
import { Arrow } from "../components/Arrow";
import styles from "./Closing.module.css";

export function Closing() {
  const {
    copy: { closing: t },
  } = useLocale();
  const closing = usePinProgress<HTMLElement>(0.48);
  return (
    <footer id="credits" className={styles.closing} ref={closing}>
      <div className={styles.spread}>
        <div className={styles.view}>
          <picture>
            <source
              srcSet={imageSet("roof", [960, 1440, 1920, 2560, 3840])}
              sizes="(max-width: 900px) max(110vw, 105vh), 110vw"
            />
            <Image
              fill
              unoptimized
              src={`${basePath}/media/landscape/roof.jpg`}
              alt={t.alt}
            />
          </picture>
          <div className={styles.signature}>
            <span>Forma</span>
          </div>
          <p>{t.end}</p>
        </div>
        <div className={styles.colophon}>
          <div className={styles.notes}>
            <h2>{t.credits}</h2>
            <p>{t.sources}</p>
            <p>{t.exterior}</p>
            <p>{t.interior}</p>
            <p>{t.landscape}</p>
          </div>
          <a href="#top" className={styles.back}>
            {t.back} <Arrow />
          </a>
        </div>
      </div>
    </footer>
  );
}
