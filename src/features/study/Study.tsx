import { Surface } from "./Surface";
import Image from "next/image";
import styles from "./Study.module.css";
export function Study() {
  return (
    <section id="study" aria-labelledby="study-title" className={styles.study}>
      <header>
        <h2 id="study-title">Floating planes</h2>
        <p>A conceptual pavilion in points of light.</p>
      </header>
      <div className={styles.stage}>
        <Image
          unoptimized
          width={1800}
          height={900}
          src="/pavilion.webp"
          alt="A stepped pavilion with a tall stone spine, two cantilevered roofs and amber screens."
        />
        <Surface />
      </div>
    </section>
  );
}
