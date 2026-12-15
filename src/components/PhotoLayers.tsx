import { basePath } from "../lib/basePath";
import styles from "./PhotoLayers.module.css";
import Image from "next/image";
import { Fragment, useEffect, type Dispatch } from "react";
import type { Selection, Action } from "../lib/selection";

type Photo = Readonly<{ id: string; position: string }>;

export function PhotoLayers<Item extends Photo>({
  state,
  alt,
  dispatch,
  variant,
  framing = (photo) => photo.position,
  source = (id) => `${basePath}/media/${id}.webp`,
}: {
  state: Selection<Item>;
  alt: (photo: Item) => string;
  framing?: (photo: Item) => string;
  variant?: { media: string; source: (id: string) => string };
  source?: (id: string) => string;
  dispatch: Dispatch<Action<Item>>;
}) {
  const Frame = variant ? "picture" : Fragment;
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
              ...(variant
                ? {
                    "--original": `url(${source(layer.target.id)})`,
                    "--standard": `url(${variant.source(layer.target.id)})`,
                  }
                : { backgroundImage: `url(${source(layer.target.id)})` }),
              backgroundPosition: framing(layer.target),
            }}
          />
        ))}
      {[missing ? null : current, pending?.target].map(
        (item) =>
          item && (
            <Frame key={item.id}>
              {variant && (
                <source
                  media={variant.media}
                  srcSet={variant.source(item.id)}
                />
              )}
              <Image
                className={
                  state.outgoing.length && item === current
                    ? styles.incoming
                    : undefined
                }
                fill
                unoptimized
                src={source(item.id)}
                alt={alt(item)}
                style={{
                  objectPosition: framing(item),
                }}
                aria-hidden={item === pending?.target}
                loading={item === pending?.target ? "eager" : "lazy"}
                onLoad={
                  pending && item === pending.target
                    ? (event) => {
                        void event.currentTarget.decode().then(
                          () => dispatch({ type: "ready", request: pending }),
                          () => dispatch({ type: "failed", request: pending }),
                        );
                      }
                    : undefined
                }
                onError={
                  pending && item === pending.target
                    ? () => dispatch({ type: "failed", request: pending })
                    : () => dispatch({ type: "missing", target: item })
                }
              />
            </Frame>
          ),
      )}
    </>
  );
}
