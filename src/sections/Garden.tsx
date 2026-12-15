"use client";

import Image from "next/image";
import { useRef } from "react";
import { usePinProgress } from "../components/usePinProgress";
import { usePhotoMotion } from "../components/usePhotoMotion";
import styles from "./Garden.module.css";

type View = "canopy" | "steps" | "roof";

function LandscapePhoto({ view, alt }: { view: View; alt: string }) {
  const path = `/media/landscape/${view}`;
  return (
    <picture>
      <source
        media="(max-width: 700px) and (max-resolution: 2dppx), (max-width: 1150px) and (max-height: 820px) and (max-resolution: 1dppx)"
        srcSet={`${path}-1440.jpg`}
      />
      <source
        media="(max-width: 900px) and (max-resolution: 2dppx), (max-width: 2050px) and (max-height: 1450px) and (max-resolution: 1dppx)"
        srcSet={`${path}-2560.jpg`}
      />
      <source
        media="(max-width: 1920px) and (max-height: 980px) and (max-resolution: 2dppx)"
        srcSet={`${path}-3840.jpg`}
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
              Architecture <span>&amp; nature</span>
            </h2>
          </div>
          <p>
            Follow the line where building meets landscape, from the water’s
            surface to the treetops.
          </p>
        </header>
        <figure className={styles.canopy} data-landscape="canopy">
          <div ref={canopy} className={styles.photo}>
            <LandscapePhoto
              view="canopy"
              alt="A two-storey glazed house among trees with a wooden deck across dark water."
            />
          </div>
          <div className={styles.detail}>
            <picture>
              <source
                media="(min-width: 901px) and (resolution > 1dppx)"
                srcSet="/media/landscape/deck-2520.jpg"
              />
              <Image
                src="/media/landscape/deck.jpg"
                alt="The timber boards and dark water beneath the glazed volume."
                width={1440}
                height={480}
                unoptimized
              />
            </picture>
            <span>Deck detail</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>Among the trees</h3>
            <p>
              Trunks and window frames share a rhythm. At their feet, a timber
              walk separates the glass from its reflection.
            </p>
          </figcaption>
        </figure>
        <figure className={styles.steps} data-landscape="steps">
          <div className={styles.photo}>
            <LandscapePhoto
              view="steps"
              alt="A long pale stair rising between a planted stone bank and a horizontal-clad wall."
            />
          </div>
          <div className={styles.detail} aria-hidden="true">
            <LandscapePhoto view="steps" alt="" />
            <span>Stone & planting</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>A planted ascent</h3>
            <p>
              Pale courses in the wall mark the climb. Across the steps,
              trailing branches almost cover the stone retaining edge.
            </p>
          </figcaption>
        </figure>
        <figure className={styles.roof} data-landscape="roof">
          <div className={styles.photo}>
            <LandscapePhoto
              view="roof"
              alt="A long, low glazed cabin with an angled timber-framed roof and trees behind the deck."
            />
          </div>
          <div className={styles.detail} aria-hidden="true">
            <LandscapePhoto view="roof" alt="" />
            <span>Timber eaves</span>
          </div>
          <figcaption className={styles.caption}>
            <h3>Below the pines</h3>
            <p>
              The roof drops towards the deck. A narrow line of timber traces
              its slope against the upright pines.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
