"use client";

import { basePath } from "../../lib/basePath";
import { useLocale } from "../../i18n/Locale";
import { usePinProgress } from "../../components/usePinProgress";
import { usePhotoMotion } from "../../components/usePhotoMotion";
import { openPhoto } from "../../components/openPhoto";
import Image from "next/image";
import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { interiors } from "../gallery/interiors";
import { initialSelection, residences, select } from "./selection";
import { PhotoLayers } from "../../components/PhotoLayers";
import { Arrow } from "../../components/Arrow";
import styles from "./Explorer.module.css";

type Residence = (typeof residences)[number];

function Details({
  house,
  index,
  setIndex,
}: {
  house: Residence;
  index: number;
  setIndex: (index: number) => void;
}) {
  const { copy } = useLocale();
  const text = copy.residences[house.id];
  const { id, position } = house.studies[index] ?? house.studies[0];
  const { note } = copy.features[id];
  return (
    <div
      className={styles.detail}
      role="group"
      aria-label={copy.actions.details(text.name)}
    >
      <button
        type="button"
        className={styles.crop}
        aria-label={copy.actions.show(
          copy.features[house.studies[index === 0 ? 1 : 0].id].label,
        )}
        onClick={() => setIndex(index === 0 ? 1 : 0)}
      >
        <span aria-hidden="true">
          <span
            key={id}
            style={{
              backgroundImage: `url(${basePath}/media/${house.id}.webp)`,
              backgroundPosition: position,
            }}
          />
        </span>
        <Arrow />
      </button>
      <div className={styles.notes}>
        <div>
          {house.studies.map(({ id: name }, i) => (
            <button
              key={name}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            >
              {copy.features[name].label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {index === 0 && (
            <span className={styles.guide} aria-hidden="true">
              {text.guide}
            </span>
          )}
          <span key={id}>{note}</span>
        </p>
      </div>
    </div>
  );
}

export function Explorer() {
  const { copy } = useLocale();
  const t = copy.explorer;
  const photos = copy.residences;
  const [state, dispatch] = useReducer(select, initialSelection);
  const { current, pending, failed, missing } = state;
  const [indices, setIndices] = useState<
    Partial<Record<Residence["id"], number>>
  >({});
  const index = indices[current.id] ?? 0;
  function framing(house: Residence) {
    const study = house.studies[indices[house.id] ?? 0] ?? house.studies[0];
    return `50% ${study.camera}%`;
  }
  const atlas = usePinProgress<HTMLElement>(0.5);
  const [previewReady, setPreviewReady] = useState(false);
  useEffect(() => {
    const host = atlas.current;
    if (!host) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPreviewReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [atlas]);
  const photograph = useRef<HTMLDivElement>(null);
  const {
    id: feature,
    position,
    camera,
  } = current.studies[index] ?? current.studies[0];
  const [x, y] = position.split(" ").map((n) => parseFloat(n) / 100);
  const studyStyle: CSSProperties &
    Record<`--${string}`, string | number | undefined> = {
    "--interior-preview": previewReady
      ? `url(${basePath}/media/delivery/interior-2-1920.webp)`
      : undefined,
    "--ratio": current.aspect,
    "--x": x,
    "--y": y,
    "--camera": camera / 100,
    "--source": `url(${basePath}/media/${current.id}.webp)`,
    "--region": position,
  };
  usePhotoMotion(photograph, current.id + feature, "lens");
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section
      className={styles.explorer}
      ref={atlas}
      id="facades"
      tabIndex={-1}
      aria-labelledby="collection"
    >
      <div
        className={styles.stage}
        data-feature={feature}
        data-direction={current.direction}
        style={studyStyle}
      >
        <header>
          <h2 id="collection">{t.title}</h2>
          <div className={styles.controls}>
            <button
              onClick={() => dispatch({ type: "step", by: -1 })}
              data-step="previous"
              aria-label={t.previous}
            >
              <Arrow back />
            </button>
            <button
              onClick={() => dispatch({ type: "step", by: 1 })}
              data-step="next"
              aria-label={t.next}
            >
              <Arrow />
            </button>
          </div>
        </header>
        <figure>
          <div className={styles.frame} aria-busy={!!pending}>
            <div ref={photograph} className={styles.field}>
              <PhotoLayers
                state={state}
                alt={(item) => photos[item.id].alt}
                dispatch={dispatch}
                framing={framing}
              />
            </div>
            <div role="status">
              {failed
                ? copy.actions.retryError(photos[failed.id].name)
                : pending
                  ? copy.common.loading
                  : ""}
            </div>
            {!missing && (
              <button
                className={styles.enlarge}
                aria-label={copy.actions.enlarge(photos[current.id].name)}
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
              <small>
                {String(residences.indexOf(current) + 1).padStart(2, "0")} <i />{" "}
                {String(residences.length).padStart(2, "0")}
              </small>
              <strong>{photos[current.id].name}</strong>{" "}
              {photos[current.id].caption}
            </span>
          </figcaption>
        </figure>
        {!missing && (
          <>
            <Details
              house={current}
              key={current.id}
              index={index}
              setIndex={(next) =>
                setIndices({ ...indices, [current.id]: next })
              }
            />
            <div className={styles.focus} aria-hidden="true">
              <span key={feature} />
            </div>
            {["down", "up"].map((direction) => (
              <div
                key={direction}
                className={styles.leader}
                data-path={direction}
                aria-hidden="true"
              >
                <svg
                  key={feature}
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 H20 L80 100 H100"
                    vectorEffect="non-scaling-stroke"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            ))}
            <div
              className={styles.transfer}
              aria-hidden="true"
              key={current.id + feature}
            />
          </>
        )}
        <div className={styles.rail}>
          <ul>
            {residences.map((item) => (
              <li key={item.id}>
                <button
                  aria-pressed={current === item}
                  onClick={() => dispatch({ type: "select", target: item })}
                >
                  <Image
                    src={`${basePath}/media/${item.id}-small.webp`}
                    onError={({ currentTarget }) => {
                      currentTarget.hidden = true;
                    }}
                    alt=""
                    width={240}
                    height={192}
                    unoptimized
                  />
                  <span>
                    {photos[item.id].name}
                    <small>{photos[item.id].detail}</small>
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

                <a href={`${basePath}/media/${item.id}.webp`}>
                  {photos[item.id].name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a className={styles.next} href="#interiors">
          <span>{t.collection}</span> {copy.nav.interiors}{" "}
          <small>
            {interiors.length} {t.photographs}
          </small>{" "}
          <Arrow />
        </a>
      </div>
      <dialog ref={dialog} aria-label={photos[current.id].name}>
        <Image
          fill
          unoptimized
          src={`${basePath}/media/${current.id}.webp`}
          alt={photos[current.id].alt}
        />
        <button aria-label={t.close} onClick={() => dialog.current?.close()}>
          ×
        </button>
      </dialog>
    </section>
  );
}
