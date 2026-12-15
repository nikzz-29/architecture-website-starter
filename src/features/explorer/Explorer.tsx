"use client";

import { usePinProgress } from "../../components/usePinProgress";
import { usePhotoMotion } from "../../components/usePhotoMotion";
import { openPhoto } from "../../components/openPhoto";
import Image from "next/image";
import { useReducer, useRef, useState, type CSSProperties } from "react";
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
  const [label, position, note] = house.studies[index] ?? house.studies[0];
  return (
    <div
      className={styles.detail}
      role="group"
      aria-label={house.name + " details"}
    >
      <button
        type="button"
        className={styles.crop}
        aria-label={"Show " + house.studies[index === 0 ? 1 : 0][0] + " detail"}
        onClick={() => setIndex(index === 0 ? 1 : 0)}
      >
        <span aria-hidden="true">
          <span
            key={label}
            style={{
              backgroundImage: "url(/media/" + house.id + ".webp)",
              backgroundPosition: position,
            }}
          />
        </span>
        <Arrow />
      </button>
      <div className={styles.notes}>
        <div>
          {house.studies.map(([name], i) => (
            <button
              key={name}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {index === 0 && (
            <span className={styles.guide} aria-hidden="true">
              {house.guide}
            </span>
          )}
          <span key={label}>{note}</span>
        </p>
      </div>
    </div>
  );
}

export function Explorer() {
  const [state, dispatch] = useReducer(select, initialSelection);
  const { current, pending, failed, missing } = state;
  const [indices, setIndices] = useState<
    Partial<Record<Residence["id"], number>>
  >({});
  const index = indices[current.id] ?? 0;
  function framing(house: Residence) {
    const study = house.studies[indices[house.id] ?? 0] ?? house.studies[0];
    return `50% ${study[3]}%`;
  }
  const atlas = usePinProgress<HTMLElement>(0.5);
  const photograph = useRef<HTMLDivElement>(null);
  const [feature, position, , camera] =
    current.studies[index] ?? current.studies[0];
  const [x, y] = position.split(" ").map((n) => parseFloat(n) / 100);
  const studyStyle: CSSProperties &
    Record<`--${string}`, string | number | undefined> = {
    "--ratio": current.aspect,
    "--x": x,
    "--y": y,
    "--camera": camera / 100,
    "--source": `url(/media/${current.id}.webp)`,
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
            <div ref={photograph} className={styles.field}>
              <PhotoLayers
                state={state}
                dispatch={dispatch}
                framing={framing}
              />
            </div>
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
              <small>
                {String(residences.indexOf(current) + 1).padStart(2, "0")} <i />{" "}
                {String(residences.length).padStart(2, "0")}
              </small>
              <strong>{current.name}</strong> {current.caption}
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
        <a className={styles.next} href="#interiors">
          <span>Next collection</span> Interiors{" "}
          <small>{interiors.length} photographs</small> <Arrow />
        </a>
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
