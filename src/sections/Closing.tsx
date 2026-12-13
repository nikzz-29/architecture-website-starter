import { Arrow } from "../components/Arrow";
import styles from "./Closing.module.css";

export function Closing() {
  return (
    <footer className={styles.closing}>
      <div className={styles.signature}>Forma</div>
      <div className={styles.notes}>
        <h2>Image credits</h2>
        <p>
          Exteriors drawn from the “Современные дома” Pinterest collection. The
          cover is AI-expanded.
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
          Landscape photography by Amar Preciado and Max Vakhtbovych via Pexels,
          and Nhi Ly via Unsplash.
        </p>
      </div>
      <a href="#top" className={styles.back}>
        Back to top <Arrow />
      </a>
    </footer>
  );
}
