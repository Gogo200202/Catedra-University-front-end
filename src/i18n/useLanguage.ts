import { use } from "react";
import { LanguageContext } from "./LanguageContext.ts";
import type { LanguageApi } from "./LanguageContext.ts";

export function useLanguage(): LanguageApi {
  const ctx = use(LanguageContext);
  return {
    lang: ctx.state.lang,
    setLang: ctx.actions.setLang,
    t: ctx.actions.t,
  };
}
