import "@fontsource-variable/manrope";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { LocaleProvider } from "../i18n/Locale";
import { en } from "../i18n/en";
import { ru } from "../i18n/ru";
import "../styles/global.css";

async function language() {
  return (await cookies()).get("forma-lang")?.value === "ru" ? "ru" : "en";
}

export async function generateMetadata(): Promise<Metadata> {
  return (await language()) === "ru" ? ru.meta : en.meta;
}

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const initial = await language();
  return (
    <html lang={initial}>
      <body>
        <LocaleProvider initial={initial}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
