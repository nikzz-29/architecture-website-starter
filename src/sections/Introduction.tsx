import Image from "next/image";
import styles from "./Introduction.module.css";

export function Introduction() {
  return (
    <section id="reading" className={styles.intro} aria-labelledby="approach">
      <div className={styles.spread} data-pin-lock="">
        <div className={styles.primary}>
          <Image unoptimized src="/media/cover.webp" alt="" fill />
          <span>Cover house</span>
        </div>
        <figure>
          <Image
            unoptimized
            src="/media/house-01.webp"
            alt="A second house with a high canopy above a narrow porch roof and steps across the lawn."
            fill
          />
          <figcaption>Second house</figcaption>
        </figure>
        <div className={styles.copy}>
          <p>Two entrances</p>
          <h2 id="approach">
            Shelter starts <em>at the street.</em>
          </h2>
          <dl>
            <div>
              <dt>Overhang</dt>
              <dd>On the cover, a deep roof shades the upstairs windows.</dd>
            </div>
            <div>
              <dt>Canopy</dt>
              <dd>
                At the second house, a thin canopy echoes the high roofline.
              </dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>Pale slabs cross both lawns, drawing the eye to the door.</dd>
            </div>
          </dl>
          <a href="#facades">
            Explore the facades <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
    </section>
  );
}
