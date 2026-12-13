import { residences } from "../features/explorer/selection";
import { interiors } from "../features/gallery/interiors";
import Image from "next/image";
import styles from "./Cover.module.css";

export function Cover() {
  return (
    <section className={styles.cover} aria-labelledby="title">
      <div className={styles.depth}>
        <div className={styles.scene}>
          <Image
            src="/media/cover.webp"
            alt="Sunlit stone facade with stepped dark eaves and a garden path leading to the central entrance."
            fill
            unoptimized
            preload
          />
          <h1 id="title" className={styles.title}>
            <span>Residences</span>
          </h1>
          <div aria-hidden="true" className={styles.facade} />
        </div>
      </div>
      <div className={styles.caption}>
        <div>
          <p>Forma photographic journal</p>
          <p>Follow the line of the roof, from the street to the front door.</p>
        </div>
        <a href="#reading">
          <Image
            unoptimized
            src="/media/house-01.webp"
            alt=""
            width={100}
            height={100}
          />
          <span>
            Start the study
            <small>
              {residences.length} facades · {interiors.length} interiors
            </small>
          </span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
