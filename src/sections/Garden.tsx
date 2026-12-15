"use client";

import { imageSet } from "../lib/imageDelivery";
import { basePath } from "../lib/basePath";
import { useLocale } from "../i18n/Locale";
import Image from "next/image";
import { useRef } from "react";
import { usePinProgress } from "../components/usePinProgress";
import { usePhotoMotion } from "../components/usePhotoMotion";
import styles from "./Garden.module.css";

type View = "canopy" | "steps" | "roof";

function LandscapePhoto({ view, alt }: { view: View; alt: string }) {
  const path = `${basePath}/media/landscape/${view}`;
  return (
    <picture>
      <source
        srcSet={imageSet(view, [960, 1440, 1920, 2560, 3840])}
        sizes="(max-width: 650px) 140vw, (max-width: 900px) 110vw, (min-height: 560px) max(86vw, 155vh), 100vw"
      />
      <Image
        fill
        unoptimized
        src={path + ".jpg"}
        alt={alt}
        aria-hidden={false}
      />
    </picture>
  );
}

export function Garden() {
  const {
    copy: { garden: t },
  } = useLocale();
  const garden = usePinProgress<HTMLElement>(0.48);
  const canopy = useRef<HTMLDivElement>(null);
  usePhotoMotion(canopy, "canopy", "pan");

  return (
    <section
      id="garden"
      ref={garden}
      className={styles.garden}
      aria-labelledby="ground"
    >
      <div className={styles.stage}>
        <header className={styles.heading}>
          <div className={styles.line}>
            <h2 id="ground">
              {t.title} <span>{t.continuation}</span>
            </h2>
          </div>
          <p>{t.lead}</p>
        </header>
        <figure className={styles.canopy} data-landscape="canopy">
          <div ref={canopy} className={styles.photo}>
            <LandscapePhoto view="canopy" alt={t.canopyAlt} />
          </div>
          <div className={styles.detail}>
            <picture>
              <source
                media="(min-width: 901px) and (resolution > 1dppx)"
                srcSet={`${basePath}/media/landscape/deck-2520.jpg`}
              />
              <Image
                src={`${basePath}/media/landscape/deck.jpg`}
                alt={t.deckAlt}
                width={1440}
                height={480}
                unoptimized
              />
            </picture>
            <span>{t.deck}</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>{t.trees}</h3>
            <p>{t.treesText}</p>
          </figcaption>
        </figure>
        <figure className={styles.steps} data-landscape="steps">
          <div className={styles.photo}>
            <LandscapePhoto view="steps" alt={t.stepsAlt} />
          </div>
          <div className={styles.detail} aria-hidden="true">
            <LandscapePhoto view="steps" alt="" />
            <span>{t.stone}</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>{t.ascent}</h3>
            <p>{t.ascentText}</p>
          </figcaption>
        </figure>
        <figure className={styles.roof} data-landscape="roof">
          <div className={styles.photo}>
            <LandscapePhoto view="roof" alt={t.roofAlt} />
          </div>
          <div className={styles.detail} aria-hidden="true">
            <LandscapePhoto view="roof" alt="" />
            <span>{t.timber}</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>{t.pines}</h3>
            <p>{t.pinesText}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
