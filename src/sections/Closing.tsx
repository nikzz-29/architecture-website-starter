import Image from "next/image";
import { Arrow } from "../components/Arrow";
import styles from "./Closing.module.css";

export function Garden() {
  return (
    <figure id="garden" className={styles.garden}>
      <Image
        fill
        unoptimized
        src="/media/house-02.webp"
        alt="Rounded shrubs on either side of a straight white path leading up to the house."
      />
      <figcaption>
        At ground level
        <span>
          Clipped shrubs soften the straight edges of the path at “Stone spine”.
        </span>
      </figcaption>
    </figure>
  );
}

export function Closing() {
  return (
    <footer className={styles.closing}>
      <div className={styles.signature}>Forma</div>
      <div className={styles.notes}>
        <h2>Image credits</h2>
        <p>
          Exteriors and interiors drawn from the “Современные дома” Pinterest
          collection. The cover is AI-expanded.
        </p>
        <p>
          “Brick corner” bears the mark “Brickland Architecture”. Individual
          photographers are unconfirmed.
        </p>
      </div>
      <a href="#top" className={styles.back}>
        Back to top <Arrow />
      </a>
    </footer>
  );
}
