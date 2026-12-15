"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
  useLayoutEffect,
  type ReactNode,
} from "react";
import { basePath } from "../lib/basePath";
import { en } from "./en";
import { ru } from "./ru";

const dictionaries = { en, ru };
type Language = keyof typeof dictionaries;
const Locale = createContext<{
  language: Language;
  copy: typeof en;
  choose: (language: Language) => void;
} | null>(null);

function subscribe() {
  return () => {};
}

function preference(): Language {
  return document.cookie.split("; ").includes("forma-lang=ru") ? "ru" : "en";
}

export function LocaleProvider({
  initial,
  children,
}: {
  initial: Language;
  children: ReactNode;
}) {
  const saved = useSyncExternalStore(subscribe, preference, () => initial);
  const [selected, setSelected] = useState<Language>();
  const language = selected ?? saved;
  const copy = dictionaries[language];
  function choose(next: Language) {
    if (language === next) return;
    document.cookie = `forma-lang=${next}; Path=${basePath}/; Max-Age=31536000; SameSite=Lax`;
    setSelected(next);
  }
  useLayoutEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <Locale.Provider value={{ language, copy, choose }}>
      <title>{copy.meta.title}</title>
      <meta name="description" content={copy.meta.description} />
      {children}
    </Locale.Provider>
  );
}

export function useLocale() {
  const locale = useContext(Locale);
  if (!locale) throw Error("Missing LocaleProvider");
  return locale;
}
