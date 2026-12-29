import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "./LanguageContext.ts";
import { dictionaries } from "./translations.ts";
import type { Lang } from "./translations.ts";

export function AppLanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key: keyof (typeof dictionaries)["en"]) => dictionaries[lang][key],
    [lang],
  );

  const value = useMemo(
    () => ({ state: { lang }, actions: { setLang, t }, meta: {} }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
