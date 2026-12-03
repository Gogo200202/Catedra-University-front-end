import { use } from "react";
import { UserContext } from "./UserContext.ts";
import type { UserApi } from "./UserContext.ts";

export function useUser(): UserApi {
  const ctx = use(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return {
    user: ctx.state.user,
    login: ctx.actions.login,
    updateUser: ctx.actions.updateUser,
    logout: ctx.actions.logout,
  };
}
