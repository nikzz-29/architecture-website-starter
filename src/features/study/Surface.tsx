"use client";
import { useEffect, useRef, useState } from "react";
import type { pavilion } from "../../graphics/pavilion";
import styles from "./Study.module.css";

function Live() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [generation, restart] = useState(0);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    function restore() {
      restart((value) => value + 1);
    }
    let worker: Worker;
    try {
      worker = new Worker(
        new URL("../../graphics/origins.worker.ts", import.meta.url),
        { type: "module" },
      );
    } catch {
      return;
    }
    canvas.addEventListener("webglcontextrestored", restore);
    worker.onerror = () => worker.terminate();
    worker.onmessage = ({
      data,
    }: MessageEvent<ReturnType<typeof pavilion>>) => {
      worker.terminate();
      void import("../../graphics/scene")
        .then(({ mount }) => {
          if (!cancelled) dispose = mount(canvas, data);
        })
        .catch(() => {
          delete canvas.dataset.quality;
        });
    };
    return () => {
      cancelled = true;
      worker.terminate();
      canvas.removeEventListener("webglcontextrestored", restore);
      dispose?.();
    };
  }, [generation]);
  return <canvas key={generation} ref={ref} />;
}

export function Surface() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    function update() {
      const destination = document.documentElement.dataset.navigating;
      if (near && !motion.matches && destination && destination !== "study")
        return;
      setEnabled(near && !motion.matches);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = !!entry?.isIntersecting;
        update();
      },
      { rootMargin: "300px" },
    );
    observer.observe(host);
    document.addEventListener("sectionnavigationend", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("sectionnavigationend", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <div ref={ref} className={styles.surface} aria-hidden="true">
      {enabled && <Live />}
    </div>
  );
}
