"use client";
import Image from "next/image";
import { usePinProgress } from "../components/usePinProgress";
import { Arrow } from "../components/Arrow";
import styles from "./Closing.module.css";

export function Closing() {
  const closing = usePinProgress<HTMLElement>(0.48);
  return (
    <footer id="credits" className={styles.closing} ref={closing}>
      <div className={styles.spread}>
        <div className={styles.view}>
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/media/landscape/roof-1440.jpg"
            />
            <source
              media="(max-resolution: 1dppx) and (max-width:2200px)"
              srcSet="/media/landscape/roof-2560.jpg"
            />
            <source
              media="(max-width: 1920px) and (max-height: 980px) and (max-resolution: 1.8dppx), (max-width: 1740px) and (max-height: 980px) and (max-resolution: 2dppx)"
              srcSet="/media/landscape/roof-3840.jpg"
            />
            <Image
              fill
              unoptimized
              src="/media/landscape/roof.jpg"
              alt="Trees reflected in the glazing beneath a long timber roof."
            />
          </picture>
          <div className={styles.signature}>
            <span>Forma</span>
          </div>
          <p>
            Back in the forest, the roof draws a single line across the trees.
            The glass below it lets the forest appear twice.
          </p>
        </div>
        <div className={styles.colophon}>
          <div className={styles.notes}>
            <h2>Image credits</h2>
            <p>
              Exteriors drawn from the “Современные дома” Pinterest collection.
              The cover is AI-expanded.
            </p>
            <p>
              “Brick corner” bears the mark “Brickland Architecture”. Exterior
              photographers are unconfirmed.
            </p>
            <p>
              Interior photography by Lotus Design N Print, Franco Debartolo and
              Peter Muniz via Unsplash.
            </p>
            <p>
              Landscape photography by Amar Preciado and Max Vakhtbovych via
              Pexels, and Nhi Ly via Unsplash.
            </p>
          </div>
          <a href="#top" className={styles.back}>
            Back to top <Arrow />
          </a>
        </div>
      </div>
    </footer>
  );
}
