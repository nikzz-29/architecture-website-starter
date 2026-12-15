"use client";

import { basePath } from "../../lib/basePath";
import { useLocale } from "../../i18n/Locale";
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
  return `${basePath}/media/${id}.jpg`;
}

function standard(id: string) {
  return `${basePath}/media/delivery/${id}-2560.webp`;
}

function Thumbnail({ id, index }: { id: string; index: number }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <span>{index + 1}</span>;
  return (
    <picture>
      <source
        srcSet={`${basePath}/media/${id}-small.webp 1x, ${basePath}/media/${id}-small@2x.webp 2x`}
      />
      <Image
        alt=""
        width={144}
        height={192}
        unoptimized
        src={`${basePath}/media/${id}-small.webp`}
        onError={() => setBroken(true)}
      />
    </picture>
  );
}

export function Gallery() {
  const { copy } = useLocale();
  const t = copy.gallery;
  const photos = copy.interiors;
  const [state, dispatch] = useReducer(select, initialSelection);
  const { current, failed, pending, missing } = state;
  const sequence = usePinProgress<HTMLElement>(0.48);
  const approach = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const host = sequence.current;
    if (!host) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [sequence]);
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
  usePhotoMotion(photograph, current.id + ready, "pan");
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
              {ready && (
                <PhotoLayers
                  source={original}
                  variant={{ media: standardScreen, source: standard }}
                  state={state}
                  alt={(item) => photos[item.id].alt}
                  dispatch={dispatch}
                />
              )}
            </div>
          </div>
        </div>
        <div className={styles.shade} />
        <aside className={styles.detail} aria-label={t.detail}>
          {!missing && ready && (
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
          <p key={current.id + "-note"}>{photos[current.id].note}</p>
        </aside>
        <div className={styles.ribbon}>
          <div className={styles.track}>
            {interiors.map((item, index) => (
              <button
                type="button"
                key={item.id}
                tabIndex={-1}
                aria-label={copy.actions.select(photos[item.id].title)}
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
                      ? `url(${basePath}/media/delivery/${item.id}-1920.webp)`
                      : undefined,
                  }}
                />
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                {photos[item.id].title}
              </button>
            ))}
          </div>
        </div>
        <header>
          <h2 id="gallery-title">{copy.nav.interiors}</h2>
          <span key={number}>
            {number} / {interiors.length}
          </span>
        </header>
        <div className={styles.copy} aria-live="polite" aria-atomic="true">
          <h3 key={current.id}>{photos[current.id].title}</h3>
          <p key={current.id + "-copy"}>{photos[current.id].caption}</p>
        </div>
        <div className={styles.status} role="status">
          {failed ? (
            <>
              {copy.actions.error(photos[failed.id].title)}{" "}
              <button
                onClick={() => {
                  strip.current
                    ?.querySelectorAll("button")
                    [interiors.indexOf(failed)]?.focus({ preventScroll: true });
                  dispatch({ type: "select", target: failed });
                }}
              >
                {copy.common.retry}
              </button>
            </>
          ) : pending ? (
            copy.common.loading
          ) : (
            ""
          )}
        </div>
        <div
          ref={strip}
          className={styles.strip}
          role="group"
          aria-label={t.choose}
        >
          {interiors.map((item, index) => (
            <button
              key={item.id}
              title={photos[item.id].title}
              aria-label={photos[item.id].title}
              aria-pressed={current === item}
              onClick={() => dispatch({ type: "select", target: item })}
            >
              <Thumbnail id={item.id} index={index} />
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button
            data-step="previous"
            aria-label={t.previous}
            onClick={() => step(-1)}
          >
            <Arrow back />
          </button>
          <button data-step="next" aria-label={t.next} onClick={() => step(1)}>
            <Arrow />
          </button>
        </div>
        {!missing && (
          <button
            className={styles.expand}
            aria-label={copy.actions.view(photos[current.id].title)}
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
        <dialog ref={viewer} aria-label={photos[current.id].title}>
          <picture>
            <source media={standardScreen} srcSet={standard(current.id)} />
            <Image
              alt={photos[current.id].alt}
              src={original(current.id)}
              fill
              unoptimized
            />
          </picture>
          <button aria-label={t.close} onClick={() => viewer.current?.close()}>
            ×
          </button>
        </dialog>
        <div className={styles.staticLinks}>
          {interiors.map((item) => (
            <a key={item.id} href={original(item.id)}>
              {photos[item.id].title}
            </a>
          ))}
        </div>
      </div>
      <div ref={approach} className={styles.approach} />
    </section>
  );
}
