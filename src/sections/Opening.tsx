"use client";
import type { ReactNode } from "react";
import styles from "./Cover.module.css";

export function Opening({ children }: { children: ReactNode }) {
  return (
    <div
      className={styles.opening}
      onFocusCapture={({ target, currentTarget }) => {
        if (!target.matches(":focus-visible")) return;
        const cover = currentTarget.firstElementChild;
        if (cover && getComputedStyle(cover).position === "sticky") {
          if (cover.contains(target)) currentTarget.scrollIntoView();
          else target.closest("section")?.scrollIntoView();
        }
      }}
    >
      {children}
    </div>
  );
}
