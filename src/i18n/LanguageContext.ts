import { createContext } from "react";
import type { Dictionary, Lang, TranslationKey } from "./translations.ts";

/** Flat consumer API returned by `useLanguage()`; kept unchanged for all callers. */
export interface LanguageApi {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

export interface LanguageState {
  lang: Lang;
}

export interface LanguageActions {
  setLang: LanguageApi["setLang"];
  t: LanguageApi["t"];
}

export interface LanguageMeta {
  readonly [key: string]: never;
}

/** Provider-facing contract: state, actions, and meta are dependency-injectable. */
export interface LanguageContextValue {
  state: LanguageState;
  actions: LanguageActions;
  meta: LanguageMeta;
}

export const LanguageContext = createContext<LanguageContextValue>({
  state: { lang: "en" },
  actions: {
    setLang: () => undefined,
    t: (key: TranslationKey) => key as string,
  },
  meta: {},
});

export type { Dictionary, Lang, TranslationKey };
