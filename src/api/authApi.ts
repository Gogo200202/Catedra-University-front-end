import type { UserRole } from "../context/UserContext.ts";
import { api, authConfig } from "./client.ts";

export interface AuthResponse {
  id: string;
  name: string;
  email: string | null;
  facultyNumber?: string | null;
  degree?: string | null;
  major?: string | null;
  professorId?: string | null;
  photoUrl: string | null;
  role: UserRole;
  createdAt?: string | null;
  updatedAt?: string | null;
  jwt: string;
}

export interface CreateAccountPayload {
  name: string;
  password: string;
  role: Extract<UserRole, "student" | "teacher">;
  email?: string;
  facultyNumber?: string;
  degree?: string;
  major?: string;
  professorId?: string;
}

export interface CreatedAccount {
  id: string;
  name: string;
  email: string | null;
  facultyNumber: string | null;
  degree?: string | null;
  major?: string | null;
  professorId: string | null;
  photoUrl: string | null;
  role: UserRole;
}

export async function loginUser(identifier: string, password: string, role: UserRole): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", { identifier, email: identifier, password, role });
  return data;
}

export async function loginProfessor(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/professors/auth", { email, password });
  return data;
}

export async function createAccount(token: string, payload: CreateAccountPayload): Promise<CreatedAccount> {
  const { data } = await api.post<CreatedAccount>("/auth/admin/accounts", payload, authConfig(token));
  return data;
}

export async function fetchCurrentUser(token: string): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>("/auth/me", authConfig(token));
  return data;
}

export interface UpdateMePayload {
  name?: string;
  email?: string;
  photoUrl?: string;
  password?: string;
}

export async function updateCurrentUser(
  token: string,
  payload: UpdateMePayload,
): Promise<AuthResponse> {
  const { data } = await api.put<AuthResponse>("/auth/me", payload, authConfig(token));
  return data;
}
