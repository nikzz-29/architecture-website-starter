import Image from "next/image";
import type { Dispatch } from "react";
import type { Selection, Action } from "../lib/selection";

type Photo = Readonly<{ id: string; alt: string; position: string }>;

export function PhotoLayers<Item extends Photo>({
  state,
  dispatch,
}: {
  state: Selection<Item>;
  dispatch: Dispatch<Action<Item>>;
}) {
  const { missing, current, pending } = state;
  return [missing ? null : current, pending?.target].map(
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
  );
}
