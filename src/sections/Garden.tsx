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
            ? "(max-width: 2100px) and (max-resolution: 2dppx)"
            : "(max-width: 700px) and (max-resolution: 2dppx), (max-width: 1200px) and (max-resolution: 1dppx)"
        }
        srcSet={`${path}-1440.jpg`}
      />
      <source
        media={
          view === "canopy"
            ? "(max-width: 900px) and (max-resolution: 2dppx), (max-width: 2300px) and (max-height: 1450px) and (max-resolution: 1dppx)"
            : "(max-width: 1950px) and (max-resolution: 2dppx), (max-width: 2300px) and (max-resolution: 1dppx)"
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
            Three studies in how a building meets the ground, from a deck over
            water to a roof among the trees.
          </p>
        </header>
        <figure className={styles.canopy} data-landscape="canopy">
          <div ref={canopy} className={styles.full}>
            <LandscapePhoto
              view="canopy"
              alt="A two-storey glazed house among trees with a wooden deck across dark water."
            />
          </div>
          <figcaption className={styles.leadingNote}>
            <Image
              src="/media/landscape/deck.jpg"
              alt="Detail of the timber deck and reflections below the glazing."
              width={1440}
              height={480}
              unoptimized
            />
            <div>
              <h3>Across the water</h3>
              <p>
                Timber boards carry the approach over the water. In the glazing,
                the trees continue across the facade.
              </p>
            </div>
          </figcaption>
        </figure>
        <figure className={styles.steps} data-landscape="steps">
          <div className={styles.plate}>
            <LandscapePhoto
              view="steps"
              alt="A long pale stair rising between a planted stone bank and a horizontal-clad wall."
            />
          </div>
          <figcaption>
            <h3>A planted edge</h3>
            <p>
              The stair rises beside the wall in a straight run. Rounded shrubs
              spill over the stone retaining edges and break the line in layers.
            </p>
          </figcaption>
        </figure>
        <figure className={styles.roof} data-landscape="roof">
          <div className={styles.plate}>
            <LandscapePhoto
              view="roof"
              alt="A long, low glazed cabin with an angled timber-framed roof and trees behind the deck."
            />
          </div>
          <figcaption>
            <h3>Under the roofline</h3>
            <p>
              The roof drops toward the deck. Its sloping edge crosses the
              upright lines of the trees.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
