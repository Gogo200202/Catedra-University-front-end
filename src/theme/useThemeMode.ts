import { use } from "react";
import { ThemeContext } from "./ThemeContext.ts";
import type { ThemeApi } from "./ThemeContext.ts";

export function useThemeMode(): ThemeApi {
  const ctx = use(ThemeContext);
  return {
    mode: ctx.state.mode,
    toggleMode: ctx.actions.toggleMode,
  };
}
