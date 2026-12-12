import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/global.css";

export const metadata: Metadata = {
  title: "Residences — Forma",
  description:
    "A photographic study of contemporary homes, interiors and their surroundings.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
