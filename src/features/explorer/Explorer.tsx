"use client";

import Image from "next/image";
import { useReducer, useRef } from "react";
import { initialSelection, residences, select } from "./selection";
import styles from "./Explorer.module.css";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        transform={back ? "rotate(180 12 12)" : undefined}
        d="M3 12h17m-7-7 7 7-7 7"
      />
    </svg>
  );
}

export function Explorer() {
  const [{ current, pending, failed, missing }, dispatch] = useReducer(
    select,
    initialSelection,
  );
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
        <div className={styles.frame} aria-busy={!!pending}>
          {[missing ? null : current, pending?.target].map(
            (item) =>
              item && (
                <Image
                  fill
                  unoptimized
                  key={item.id}
                  src={`/media/${item.id}.webp`}
                  alt={item.alt}
                  style={{ objectPosition: item.position }}
                  aria-hidden={item === pending?.target}
                  loading={item === pending?.target ? "eager" : "lazy"}
                  onLoad={
                    pending && item === pending.target
                      ? () => dispatch({ type: "ready", request: pending })
                      : undefined
                  }
                  onError={
                    pending && item === pending.target
                      ? () => dispatch({ type: "failed", request: pending })
                      : () => dispatch({ type: "missing", target: item })
                  }
                />
              ),
          )}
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
                dialog.current?.showModal();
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
          <strong>{current.name}</strong> {current.caption}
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
