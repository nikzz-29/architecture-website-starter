"use client";

import { usePhotoMotion } from "../../components/usePhotoMotion";
import { openPhoto } from "../../components/openPhoto";
import Image from "next/image";
import { useReducer, useRef } from "react";
import { initialSelection, residences, select } from "./selection";
import { PhotoLayers } from "../../components/PhotoLayers";
import { Arrow } from "../../components/Arrow";
import styles from "./Explorer.module.css";

export function Explorer() {
  const [state, dispatch] = useReducer(select, initialSelection);
  const { current, pending, failed, missing } = state;
  const photograph = useRef<HTMLDivElement>(null);
  usePhotoMotion(photograph, current.id, "lens");
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section
      className={styles.explorer}
      id="facades"
      tabIndex={-1}
      aria-labelledby="collection"
    >
      <header>
        <h2 id="collection">Facade studies</h2>
        <div className={styles.controls}>
          <button
            onClick={() => dispatch({ type: "step", by: -1 })}
            aria-label="Previous residence"
          >
            <Arrow back />
          </button>
          <button
            onClick={() => dispatch({ type: "step", by: 1 })}
            aria-label="Next residence"
          >
            <Arrow />
          </button>
        </div>
      </header>
      <figure>
        <div ref={photograph} className={styles.frame} aria-busy={!!pending}>
          <PhotoLayers state={state} dispatch={dispatch} />
          <div role="status">
            {failed
              ? `Couldn’t load ${failed.name}. Select it again to retry.`
              : pending
                ? "Loading photograph…"
                : ""}
          </div>
          {!missing && (
            <button
              className={styles.enlarge}
              aria-label={`Enlarge ${current.name}`}
              aria-haspopup="dialog"
              onClick={() => {
                dispatch({ type: "select", target: current });
                openPhoto(dialog.current, photograph.current);
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
              </svg>
            </button>
          )}
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          <span key={current.id}>
            <strong>{current.name}</strong> {current.caption}
          </span>
        </figcaption>
      </figure>
      <div className={styles.rail}>
        <ul>
          {residences.map((item) => (
            <li key={item.id}>
              <button
                aria-pressed={current === item}
                onClick={() => dispatch({ type: "select", target: item })}
              >
                <Image
                  src={`/media/${item.id}-small.webp`}
                  onError={({ currentTarget }) => {
                    currentTarget.hidden = true;
                  }}
                  alt=""
                  width={240}
                  height={192}
                  unoptimized
                />
                <span>
                  {item.name}
                  <small>{item.detail}</small>
                </span>
                {current === item && (
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                  >
                    <path d="m4 12 5 5L20 6" />
                  </svg>
                )}
              </button>

              <a href={`/media/${item.id}.webp`}>{item.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialog} aria-label={current.name}>
        <Image
          fill
          unoptimized
          src={`/media/${current.id}.webp`}
          alt={current.alt}
        />
        <button
          aria-label="Close photograph"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
      </dialog>
    </section>
  );
}
