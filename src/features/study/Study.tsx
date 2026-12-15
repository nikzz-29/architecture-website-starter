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
            <h3>The silhouette</h3>
            <p>
              Two thin roofs project past the glass. The upper room steps back,
              leaving the lower roof visible at the left.
            </p>
          </article>
          <article>
            <h3>Horizontal layers</h3>
            <p>
              Read the pavilion from the steps up. A broad terrace, a projecting
              middle slab and a narrower roof give it three distinct edges.
            </p>
          </article>
          <article>
            <h3>Vertical rhythm</h3>
            <p>
              A solid spine rises through both levels. Fine screens repeat its
              upright line around the corner.
            </p>
          </article>
          <article>
            <h3>A temporary trace</h3>
            <p>
              In the interactive view, a passing current scatters the edges.
              Each point returns to its place as the current subsides.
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
