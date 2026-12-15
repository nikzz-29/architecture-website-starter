"use client";

import { basePath } from "../lib/basePath";
import { sectionNavigation } from "../components/sectionNavigation";
import { useLocale } from "../i18n/Locale";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FullImageButton } from "./FullImageButton";
import styles from "./Chapters.module.css";

const chapters = [
  "top",
  "reading",
  "facades",
  "interiors",
  "garden",
  "study",
] as const;

export function Chapters() {
  const {
    copy: { nav: t },
    language,
    choose,
  } = useLocale();
  const [chapter, setChapter] = useState(0);
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const targets = chapters.map((id) => document.getElementById(id));
    targets.push(document.getElementById("credits"));
    const cover = document.querySelector("section[aria-labelledby=title]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const disconnect = sectionNavigation(targets, motion);
    let reduced = motion.matches;
    let openingProgress = 0;
    let resume: { position: number; progress: number } | undefined;
    let anchor: { element: HTMLElement; top: number } | undefined;
    function changeMotion() {
      reduced = motion.matches;
      const reading = targets[1];
      if (!anchor && reading && pinned && reduced) {
        const position = openingProgress < 0.5 ? 0 : reading.offsetTop;
        resume = { position, progress: openingProgress };
        window.scrollTo(0, position);
      } else if (!reduced && resume && reading) {
        window.scrollTo(0, resume.progress * reading.offsetTop);
      } else if (anchor) {
        const { element, top } = anchor;
        const offset = Math.max(
          top,
          Math.min(0, innerHeight - element.offsetHeight),
        );
        window.scrollBy(0, element.getBoundingClientRect().top - offset);
      }
      if (!reduced) resume = undefined;
      resize();
    }
    let pinned = false;
    let lastScroll = scrollY;
    let width = innerWidth;
    let height = innerHeight;
    let readingPosition:
      { element: HTMLElement; fraction: number; release: number } | undefined;
    function resize() {
      if (
        (width !== innerWidth || height !== innerHeight) &&
        readingPosition &&
        reduced === motion.matches
      ) {
        const { element, fraction, release } = readingPosition;
        const bounds = element.getBoundingClientRect();
        const travel = Math.max(0, bounds.height - innerHeight);
        const offset =
          fraction * travel + release * Math.min(innerHeight, bounds.height);
        const clamped = Math.min(
          lastScroll,
          document.documentElement.scrollHeight - innerHeight,
        );
        const anchored =
          width !== innerWidth && bounds.top < innerHeight && bounds.bottom > 0;
        if (anchored || Math.abs(scrollY - clamped) <= 1)
          window.scrollBy(0, bounds.top + offset);
      }
      width = innerWidth;
      height = innerHeight;
      pinned = !!cover && getComputedStyle(cover).position === "sticky";
      update();
    }
    function update() {
      if (
        motion.matches !== reduced ||
        width !== innerWidth ||
        height !== innerHeight
      )
        return;
      lastScroll = scrollY;
      if (resume && Math.abs(scrollY - resume.position) >= 1)
        resume = undefined;
      let index = 0;
      let compact = false;
      anchor = undefined;
      const previous = readingPosition;
      readingPosition = undefined;
      targets.forEach((element, i) => {
        if (!element) return;
        const { top, height: extent } = element.getBoundingClientRect();
        if (i >= 1 && top <= 0.5 && top + extent > 0) {
          const travel = Math.max(0, extent - height);
          readingPosition = {
            element,
            fraction:
              travel > 1
                ? Math.max(0, Math.min(1, -top / travel))
                : previous?.element === element && Math.abs(top) <= 0.5
                  ? previous.fraction
                  : 0,
            release: Math.max(0, -top - travel) / Math.min(height, extent),
          };
        }
        if (i >= 2 && top < innerHeight) anchor = { element, top };
        if (i === 1) compact = top < -innerHeight * 0.06;
        if (i === 1 && pinned) {
          openingProgress = scrollY / (top + scrollY);
          if (top > 0 && cover?.parentElement)
            readingPosition = {
              element: cover.parentElement,
              fraction: openingProgress,
              release: 0,
            };
          if (openingProgress >= 0.5) index = i;
        } else if (top <= innerHeight * 0.34) index = i;
      });
      setChapter(index);
      setCompact(compact);
    }
    const layout = new ResizeObserver(() => {
      if (reduced !== motion.matches) changeMotion();
    });
    if (cover?.parentElement) layout.observe(cover.parentElement);
    if (targets[2]) layout.observe(targets[2]);
    motion.addEventListener("change", changeMotion);
    resize();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      disconnect();
      layout.disconnect();
      motion.removeEventListener("change", changeMotion);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, []);
  const links = chapters.map((id, i) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={i === chapter ? "location" : undefined}
      onClick={() => menu.current?.hidePopover?.()}
    >
      {t[id]}
    </a>
  ));
  return (
    <>
      <nav aria-label={t.label} className={styles.bar} data-compact={compact}>
        <div className={styles.identity}>
          <svg
            viewBox="0 0 36 32"
            width="32"
            height="30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 30V10L15 2v28h-5V10l-4 2.4V30zm17 0V10l14-8v6l-9 5v4l9-5v6l-9 5v7z" />
          </svg>
          Forma
        </div>
        <FullImageButton>
          {t.full}
          <span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M8 3H3v5m9-5h5v5M3 12v5h5m9-5v5h-5" />
            </svg>
          </span>
        </FullImageButton>
        <div className={styles.links}>{links}</div>
        <button
          className={styles.index}
          popoverTarget="chapters"
          aria-label={t.index}
        >
          {t[chapters[chapter] ?? "credits"]}
          <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
            <path stroke="currentColor" d="M0 4h18M0 10h18" />
          </svg>
        </button>
        <div
          className={styles.language}
          role="group"
          aria-label={t.language}
          data-language={language}
        >
          {(["en", "ru"] as const).map((code) => (
            <button
              type="button"
              key={code}
              aria-label={t[code]}
              aria-pressed={language === code}
              onClick={() => choose(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <div ref={menu} className={styles.menu} popover="auto" id="chapters">
          {links}
        </div>
      </nav>
      <dialog id="photograph" className={styles.viewer} aria-label={t.full}>
        <Image
          src={`${basePath}/media/cover.webp`}
          alt={t.alt}
          fill
          unoptimized
          loading="eager"
        />
        <form method="dialog">
          <button className={styles.close}>
            {t.close} <span aria-hidden="true">×</span>
          </button>
        </form>
      </dialog>
    </>
  );
}
