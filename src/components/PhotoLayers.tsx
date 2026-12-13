import styles from "./PhotoLayers.module.css";
import Image from "next/image";
import { useEffect, type Dispatch } from "react";
import type { Selection, Action } from "../lib/selection";

type Photo = Readonly<{ id: string; alt: string; position: string }>;

export function PhotoLayers<Item extends Photo>({
  state,
  dispatch,
  source = (id) => `/media/${id}.webp`,
}: {
  state: Selection<Item>;
  source?: (id: string) => string;
  dispatch: Dispatch<Action<Item>>;
}) {
  const { missing, current, pending } = state;

  useEffect(() => {
    if (!state.outgoing.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function settle() {
      if (reduce.matches)
        for (const layer of state.outgoing) dispatch({ type: "retire", layer });
    }
    settle();
    reduce.addEventListener("change", settle);
    return () => reduce.removeEventListener("change", settle);
  }, [state.outgoing, dispatch]);

  return (
    <>
      {!missing &&
        state.outgoing.map((layer) => (
          <span
            key={layer.target.id + "-out"}
            onAnimationEnd={() => dispatch({ type: "retire", layer })}
            className={styles.previous}
            aria-hidden="true"
            data-forward={layer.direction === 1}
            style={{
              backgroundImage: `url(${source(layer.target.id)})`,
              backgroundPosition: layer.target.position,
            }}
          />
        ))}
      {[missing ? null : current, pending?.target].map(
        (item) =>
          item && (
            <Image
              className={
                state.outgoing.length && item === current
                  ? styles.incoming
                  : undefined
              }
              fill
              unoptimized
              key={item.id}
              src={source(item.id)}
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
    </>
  );
}
