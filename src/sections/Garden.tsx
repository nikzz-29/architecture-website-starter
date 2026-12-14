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
        media={
          view === "steps"
            ? "(max-width: 700px) and (max-resolution: 2dppx), (max-width: 2300px) and (max-height: 1450px) and (max-resolution: 1dppx)"
            : "(max-width: 700px) and (max-resolution: 2dppx), (max-width: 1200px) and (max-resolution: 1dppx)"
        }
        srcSet={`${path}-1440.jpg`}
      />
      <source
        media={
          view === "canopy"
            ? "(max-width: 900px) and (max-resolution: 2dppx), (max-width: 2300px) and (max-height: 1450px) and (max-resolution: 1dppx)"
            : "(max-width: 1950px) and (max-height: 1100px) and (max-resolution: 2dppx), (max-width: 2300px) and (max-height: 1450px) and (max-resolution: 1dppx)"
        }
        srcSet={`${path}-2560.jpg`}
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
            Three ways to meet the ground. Cross the water, climb alongside
            planting, or follow a roof down to the deck.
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
            <h3>Across the water</h3>
            <p>
              The boards cross the water and turn along the glazing. The dark
              window frames divide reflections of the trees into vertical bays.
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
          <figcaption className={styles.caption}>
            <h3>A planted edge</h3>
            <p>
              The stair follows the straight wall. Shrubs spill over the rough
              stone edges, softening the opposite side in layers.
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
          <figcaption className={styles.caption}>
            <h3>Under the roofline</h3>
            <p>
              A sloping timber edge crosses the upright lines of the trees.
              Below it, the deck boards run across the front of the glass.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
