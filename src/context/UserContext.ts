import { createContext } from "react";

export type UserRole = "admin" | "teacher" | "student";

export const DEFAULT_PHOTO_URL = "no photo implemented for now";

export interface User {
  id: string;
  name: string;
  email: string | null;
  facultyNumber?: string | null;
  degree?: string | null;
  major?: string | null;
  professorId?: string | null;
  photoUrl: string | null;
  role: UserRole;
  jwt: string;
}

/** Flat consumer API returned by `useUser()`; kept unchanged for all callers. */
export interface UserApi {
  user: User | null;
  login: (identifier: string, password: string, role: UserRole) => Promise<void>;
  updateUser: (updates: Partial<User>) => void;
  logout: () => void;
}

export interface UserState {
  user: User | null;
}

export interface UserActions {
  login: UserApi["login"];
  updateUser: UserApi["updateUser"];
  logout: UserApi["logout"];
}

export interface UserMeta {
  readonly [key: string]: never;
}

/** Provider-facing contract: state, actions, and meta are dependency-injectable. */
export interface UserContextValue {
  state: UserState;
  actions: UserActions;
  meta: UserMeta;
}

export const UserContext = createContext<UserContextValue | null>(null);
