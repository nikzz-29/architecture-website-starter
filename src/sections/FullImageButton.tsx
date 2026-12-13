"use client";

import type { ReactNode } from "react";
import styles from "./Chapters.module.css";

const command = { commandfor: "photograph", command: "show-modal" };

export function FullImageButton({ children }: { children: ReactNode }) {
  return (
    <button
      {...command}
      className={styles.action}
      aria-haspopup="dialog"
      onClick={(event) => {
        if ("commandForElement" in event.currentTarget) return;
        const viewer = document.getElementById(command.commandfor);
        if (viewer instanceof HTMLDialogElement) viewer.showModal();
      }}
    >
      {children}
    </button>
  );
}
