"use client";

import type { ReactNode } from "react";
import styles from "./Cover.module.css";

export function Opening({ children }: { children: ReactNode }) {
  return (
    <div
      className={styles.opening}
      onFocusCapture={({ target, currentTarget }) => {
        if (!target.matches(":focus-visible") || target.closest("dialog"))
          return;
        const cover = currentTarget.firstElementChild;
        if (!cover || getComputedStyle(cover).position !== "sticky") return;
        if (cover.contains(target)) currentTarget.scrollIntoView();
        else if (
          target.parentElement &&
          getComputedStyle(target.parentElement).opacity !== "1"
        )
          target.closest("section")?.scrollIntoView();
      }}
    >
      {children}
    </div>
  );
}
