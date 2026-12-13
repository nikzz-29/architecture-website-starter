"use client";

import { usePinProgress } from "../../components/usePinProgress";
import { usePhotoMotion } from "../../components/usePhotoMotion";
import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";
import { openPhoto } from "../../components/openPhoto";
import { Arrow } from "../../components/Arrow";
import { PhotoLayers } from "../../components/PhotoLayers";
import { initialSelection, interiors, select } from "./interiors";
import styles from "./Gallery.module.css";

const standardScreen =
  "(max-resolution: 1dppx) and (max-width: 2048px) and (max-height: 1365px)";

function original(id: string) {
  return `/media/${id}.jpg`;
}

function standard(id: string) {
  return `/media/standard/${id}.jpg`;
}

function Thumbnail({ id, index }: { id: string; index: number }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <span>{index + 1}</span>;
  return (
    <picture>
      <source
        srcSet={`/media/${id}-small.webp 1x, /media/${id}-small@2x.webp 2x`}
      />
      <Image
        alt=""
        width={144}
        height={192}
        unoptimized
        src={`/media/${id}-small.webp`}
        onError={() => setBroken(true)}
      />
    </picture>
  );
}

export function Gallery() {
  const [state, dispatch] = useReducer(select, initialSelection);
  const { current, failed, pending, missing } = state;
  const sequence = usePinProgress<HTMLElement>(0.48);
  const approach = useRef<HTMLDivElement>(null);
  const [ribbonReady, setRibbonReady] = useState(false);
  useEffect(() => {
    const marker = approach.current;
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setRibbonReady(true);
      observer.disconnect();
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);
  const photograph = useRef<HTMLDivElement>(null);
  usePhotoMotion(photograph, current.id, "pan");
  const strip = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const step = (by: 1 | -1) => dispatch({ type: "step", by });
  const number = interiors.indexOf(current) + 1;
  return (
    <section
      ref={sequence}
      className={styles.sequence}
      id="interiors"
      aria-labelledby="gallery-title"
      onKeyDown={(event) => {
        if (
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          viewer.current?.open
        )
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          const by = event.key === "ArrowLeft" ? -1 : 1;
          const buttons = strip.current?.querySelectorAll("button");
          if (
            buttons &&
            event.target instanceof HTMLButtonElement &&
            strip.current?.contains(event.target)
          ) {
            const index =
              (Array.from(buttons).indexOf(event.target) +
                by +
                buttons.length) %
              buttons.length;
            const target = interiors[index];
            if (target) {
              buttons[index]?.focus({ preventScroll: true });
              dispatch({ type: "select", target });
            }
          } else step(by);
        }
      }}
    >
      <div className={styles.gallery}>
        <div className={styles.mat}>
          <div className={styles.pan} data-pin-lock="">
            <div
              ref={photograph}
              className={styles.photo}
              aria-busy={!!pending}
            >
              <PhotoLayers
                source={original}
                variant={{ media: standardScreen, source: standard }}
                state={state}
                dispatch={dispatch}
              />
            </div>
          </div>
        </div>
        <div className={styles.shade} />
        <aside className={styles.detail} aria-label="Photographic detail">
          {!missing && (
            <div
              key={current.id}
              className={styles.crop}
              style={{
                ...{
                  "--original": `url(${original(current.id)})`,
                  "--standard": `url(${standard(current.id)})`,
                },
                backgroundPosition: current.crop,
              }}
            />
          )}
          <p key={current.id + "-note"}>{current.note}</p>
        </aside>
        <div className={styles.ribbon}>
          <div className={styles.track}>
            {interiors.map((item, index) => (
              <button
                type="button"
                key={item.id}
                tabIndex={-1}
                aria-label={"Select " + item.title}
                data-selected={current === item}
                onClick={() => dispatch({ type: "select", target: item })}
              >
                <span
                  onPointerMove={({
                    currentTarget,
                    pointerType,
                    clientX,
                    clientY,
                  }) => {
                    if (pointerType !== "mouse") return;
                    const rect = currentTarget.getBoundingClientRect();
                    const x = (clientX - rect.left) / rect.width;
                    const y = (clientY - rect.top) / rect.height;
                    currentTarget.style.setProperty(
                      "--point",
                      `${x * 100}% ${y * 100}%`,
                    );
                  }}
                  style={{
                    backgroundPosition: item.position,
                    backgroundImage: ribbonReady
                      ? `url(/media/study/${item.id}.jpg)`
                      : undefined,
                  }}
                />
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <header>
          <h2 id="gallery-title">Interiors</h2>
          <span key={number}>
            {number} / {interiors.length}
          </span>
        </header>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <h3 key={current.id}>{current.title}</h3>
          <p key={current.id + "-copy"}>{current.caption}</p>
        </div>
        <div className={styles.status} role="status">
          {failed ? (
            <>
              Couldn’t load {failed.title}.{" "}
              <button
                onClick={() => {
                  strip.current
                    ?.querySelectorAll("button")
                    [interiors.indexOf(failed)]?.focus({ preventScroll: true });
                  dispatch({ type: "select", target: failed });
                }}
              >
                Retry
              </button>
            </>
          ) : pending ? (
            "Loading photograph…"
          ) : (
            ""
          )}
        </div>
        <div
          ref={strip}
          className={styles.strip}
          role="group"
          aria-label="Choose an interior"
        >
          {interiors.map((item, index) => (
            <button
              key={item.id}
              title={item.title}
              aria-label={item.title}
              aria-pressed={current === item}
              onClick={() => dispatch({ type: "select", target: item })}
            >
              <Thumbnail id={item.id} index={index} />
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button aria-label="Previous interior" onClick={() => step(-1)}>
            <Arrow back />
          </button>
          <button aria-label="Next interior" onClick={() => step(1)}>
            <Arrow />
          </button>
        </div>
        {!missing && (
          <button
            className={styles.expand}
            aria-label={`View full photograph of ${current.title}`}
            aria-haspopup="dialog"
            onClick={() => {
              dispatch({ type: "select", target: current });
              openPhoto(viewer.current, photograph.current);
            }}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
            </svg>
          </button>
        )}
        <dialog ref={viewer} aria-label={current.title}>
          <picture>
            <source media={standardScreen} srcSet={standard(current.id)} />
            <Image
              alt={current.alt}
              src={original(current.id)}
              fill
              unoptimized
            />
          </picture>
          <button
            aria-label="Close interior"
            onClick={() => viewer.current?.close()}
          >
            ×
          </button>
        </dialog>
        <div className={styles.staticLinks}>
          {interiors.map((item) => (
            <a key={item.id} href={original(item.id)}>
              {item.title}
            </a>
          ))}
        </div>
      </div>
      <div ref={approach} className={styles.approach} />
    </section>
  );
}
