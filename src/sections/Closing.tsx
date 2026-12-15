"use client";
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
              media="(max-width: 700px) and (max-height: 700px) and (max-resolution: 2dppx)"
              srcSet={`${basePath}/media/landscape/roof-1440.jpg`}
            />
            <source
              media="(max-width: 700px) and (max-height: 880px) and (max-resolution: 3dppx), (max-width: 900px) and (max-height: 1240px) and (max-resolution: 2dppx), (max-resolution: 1dppx) and (max-width:2200px)"
              srcSet={`${basePath}/media/landscape/roof-2560.jpg`}
            />
            <source
              media="(max-width: 900px) and (max-height: 1240px) and (max-resolution: 3dppx), (max-width: 1920px) and (max-height: 980px) and (max-resolution: 1.8dppx), (max-width: 1740px) and (max-height: 980px) and (max-resolution: 2dppx)"
              srcSet={`${basePath}/media/landscape/roof-3840.jpg`}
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
