"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { en } from "./en";
import { ru } from "./ru";

const dictionaries = { en, ru };
type Language = keyof typeof dictionaries;
const Locale = createContext<{
  language: Language;
  copy: typeof en;
  choose: (language: Language) => void;
} | null>(null);

export function LocaleProvider({
  initial,
  children,
}: {
  initial: Language;
  children: ReactNode;
}) {
  const [language, setLanguage] = useState(initial);
  function choose(next: Language) {
    if (language === next) return;
    document.cookie =
      "forma-lang=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax";
    document.documentElement.lang = next;
    const { title, description } = dictionaries[next].meta;
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    setLanguage(next);
  }
  return (
    <Locale.Provider value={{ language, copy: dictionaries[language], choose }}>
      {children}
    </Locale.Provider>
  );
}

export function useLocale() {
  const locale = useContext(Locale);
  if (!locale) throw Error("Missing LocaleProvider");
  return locale;
}
