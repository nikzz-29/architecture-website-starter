import { FullImageButton } from "./FullImageButton";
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
      <nav className={styles.bar} aria-label="Cover">
        <div className={styles.identity}>
          <svg
            viewBox="0 0 36 32"
            width="32"
            height="30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 30V10L15 2v28h-5V10l-4 2.4V30zm17 0V10l14-8v6l-9 5v4l9-5v6l-9 5v7z" />
          </svg>
          Forma
        </div>
        <span className={styles.subject}>A photographic journal</span>
        <FullImageButton>
          Full image
          <span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M8 3H3v5m9-5h5v5M3 12v5h5m9-5v5h-5" />
            </svg>
          </span>
        </FullImageButton>
      </nav>
      <p className={styles.caption}>
        <span>
          Deep eaves draw a line of shade across pale stone and glass.
        </span>
      </p>
      <dialog id="photograph" className={styles.viewer} aria-label="Full image">
        <Image
          src="/media/cover.webp"
          alt="Full frontal view of the house framed by mature trees on both sides."
          fill
          unoptimized
          loading="eager"
        />
        <form method="dialog">
          <button className={styles.close}>
            Close <span aria-hidden="true">×</span>
          </button>
        </form>
      </dialog>
    </section>
  );
}
