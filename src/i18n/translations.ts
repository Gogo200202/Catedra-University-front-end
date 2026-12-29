import { en } from "./locales/en/index.ts";
import { bg } from "./locales/bg/index.ts";

export type Lang = "en" | "bg";
export type Dictionary = typeof en;
export type TranslationKey = keyof Dictionary;

export const dictionaries: Record<Lang, Dictionary> = { en, bg };
