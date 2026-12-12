import Image from "next/image";
import styles from "./Introduction.module.css";

export function Introduction() {
  return (
    <section className={styles.intro} aria-labelledby="approach">
      <figure>
        <Image
          unoptimized
          src="/media/house-01.webp"
          alt="A pale house with a high timber-lined canopy above the steps."
          width={736}
          height={1096}
        />
      </figure>
      <div>
        <h2 id="approach">
          The entrance begins <span>at the street.</span>
        </h2>
        <p>
          Wide slabs cross the lawn. At the steps, a thin canopy repeats the
          line of the roof, bringing it down to the scale of the doorway.
        </p>
        <a href="#facades">
          Explore the facades{" "}
          <svg
            aria-hidden="true"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 3v17m-7-7 7 7 7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
