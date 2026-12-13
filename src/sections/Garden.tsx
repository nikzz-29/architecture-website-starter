"use client";

import Image from "next/image";
import { usePinProgress } from "../components/usePinProgress";
import styles from "./Garden.module.css";

export function Garden() {
  const garden = usePinProgress<HTMLElement>(0.48);
  return (
    <section
      id="garden"
      ref={garden}
      className={styles.garden}
      aria-labelledby="ground"
    >
      <div className={styles.stage}>
        <div className={styles.view}>
          <Image
            fill
            unoptimized
            src="/media/house-02.webp"
            alt="A straight white path through rounded shrubs to a recessed door beneath a dark canopy."
          />
        </div>
        <div className={styles.text}>
          <h2 id="ground">
            At ground <span>level</span>
          </h2>
          <p>
            At “Stone spine”, a pale strip of paving leads straight to the
            steps. The entrance sits in shadow.
          </p>
        </div>
        <figure className={styles.planting}>
          <div className={styles.crop} />
          <figcaption>
            <strong>Path edge</strong>
            Clipped shrubs break the straight line of the lawn. Their rounded
            shapes repeat in the planter beneath the window.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
