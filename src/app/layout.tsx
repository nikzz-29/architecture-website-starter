import "@fontsource-variable/manrope";
import { cookies } from "next/headers";
import { basePath } from "../lib/basePath";
import type { CSSProperties, ReactNode } from "react";
import { LocaleProvider } from "../i18n/Locale";
import "../styles/global.css";

async function language() {
  if (basePath) return "en";
  return (await cookies()).get("forma-lang")?.value === "ru" ? "ru" : "en";
}

const photographs: CSSProperties & Record<`--${string}`, string> = {
  "--cover-photo": `url(${basePath}/media/cover.webp)`,
  "--cover-mask": `url(${basePath}/media/facade.png)`,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const initial = await language();
  return (
    <html lang={initial}>
      <body style={photographs}>
        <LocaleProvider initial={initial}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
