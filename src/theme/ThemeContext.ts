import { createContext } from "react";

export type ThemeMode = "light" | "dark";

/** Flat consumer API returned by `useThemeMode()`; kept unchanged for all callers. */
export interface ThemeApi {
  mode: ThemeMode;
  toggleMode: () => void;
}

export interface ThemeState {
  mode: ThemeMode;
}

export interface ThemeActions {
  toggleMode: ThemeApi["toggleMode"];
}

export interface ThemeMeta {
  readonly [key: string]: never;
}

/** Provider-facing contract: state, actions, and meta are dependency-injectable. */
export interface ThemeContextValue {
  state: ThemeState;
  actions: ThemeActions;
  meta: ThemeMeta;
}

export const ThemeContext = createContext<ThemeContextValue>({
  state: { mode: "light" },
  actions: { toggleMode: () => undefined },
  meta: {},
});
