"use client";

import { Surface } from "./Surface";
import Image from "next/image";
import { usePinProgress } from "../../components/usePinProgress";
import styles from "./Study.module.css";

export function Study() {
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
            src="/pavilion.webp"
            alt="A stepped pavilion with a tall stone spine, two cantilevered roofs and amber screens."
          />
          <Surface />
        </div>
        <div className={styles.cue}>
          <span>Move across the pavilion</span>
          <span>Swipe across the pavilion</span>
        </div>
        <header>
          <h2 id="study-title">
            Floating <span>planes</span>
          </h2>
          <p>A conceptual study in points of light.</p>
        </header>
        <div className={styles.notes}>
          <article>
            <h3>Weight &amp; air</h3>
            <p>
              Two roofs reach past the glass. A tall stone spine cuts through
              both planes, anchoring their thin edges.
            </p>
          </article>
          <article>
            <h3>Light through fins</h3>
            <p>
              Amber lines wrap the corner. As the view turns, the gaps between
              them narrow into a luminous wall.
            </p>
          </article>
          <article>
            <h3>A temporary trace</h3>
            <p>
              Each point has a place in the form. A passing current scatters the
              edges, then the lines gather again.
            </p>
          </article>
        </div>
        <a href="#credits" className={styles.next}>
          Image credits <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
