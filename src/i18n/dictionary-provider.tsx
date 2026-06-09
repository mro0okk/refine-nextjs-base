"use client";

import Cookies from "js-cookie";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext } from "react";

import { type Locale } from "@/i18n/config";
import type { IDictionary } from "@/types/dictionary.type";

type DictionaryContextValue = [
  dictionary: IDictionary,
  currentLang: Locale,
  onChangeLanguage: (lang: Locale) => void,
];

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

export function DictionaryProvider({
  dictionary,
  lang,
  children,
}: {
  dictionary: IDictionary;
  lang: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const onChangeLanguage = useCallback(
    (next: Locale) => {
      Cookies.set("lang", next, { path: "/" });
      const segments = pathname.split("/");
      segments[1] = next; // swap the /[lang] segment
      router.push(segments.join("/") || "/");
      router.refresh();
    },
    [pathname, router],
  );

  return (
    <DictionaryContext.Provider value={[dictionary, lang, onChangeLanguage]}>
      {children}
    </DictionaryContext.Provider>
  );
}

/** Keeps the original API: returns [dict, currentLang, onChangeLanguage]. */
export function useDictionary(): DictionaryContextValue {
  const ctx = useContext(DictionaryContext);
  if (!ctx) {
    throw new Error("useDictionary must be used within a DictionaryProvider");
  }
  return ctx;
}
