import { api, authConfig, cachedGet, clearApiCache } from "./client.ts";

export type ResearchLanguage = "bg" | "en";

export interface LocalizedResearchText {
  bg: string;
  en: string;
}

export interface LocalizedResearchParagraphs {
  bg: string[];
  en: string[];
}

export interface ResearchProject {
  _id: string;
  name: LocalizedResearchText;
  fundingOrganization: LocalizedResearchText;
  period: string;
  contractNumber: string;
  description: LocalizedResearchText;
  content: LocalizedResearchParagraphs;
  createdAt: string;
  updatedAt: string;
}

export interface Publication {
  _id: string;
  authors: string[];
  title: string;
  venue: string;
  year: number;
  content: LocalizedResearchParagraphs;
  publicationType?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  pdfFile?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchPagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResearchResponse<T> {
  data: T[];
  pagination: ResearchPagination;
  years?: number[];
}

export type ResearchProjectPayload = Omit<ResearchProject, "_id" | "createdAt" | "updatedAt">;
export type PublicationPayload = Omit<Publication, "_id" | "createdAt" | "updatedAt">;

export interface ResearchListParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PublicationListParams extends ResearchListParams {
  year?: number;
}

export async function fetchResearchProjects(
  params: ResearchListParams = {},
): Promise<PaginatedResearchResponse<ResearchProject>> {
  return cachedGet<PaginatedResearchResponse<ResearchProject>>("/research/projects", { params });
}

export async function fetchResearchProject(id: string): Promise<ResearchProject> {
  return cachedGet<ResearchProject>(`/research/projects/${id}`);
}

export async function createResearchProject(
  token: string,
  payload: ResearchProjectPayload,
): Promise<ResearchProject> {
  const { data } = await api.post<ResearchProject>("/research/projects", payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function updateResearchProject(
  token: string,
  id: string,
  payload: Partial<ResearchProjectPayload>,
): Promise<ResearchProject> {
  const { data } = await api.put<ResearchProject>(`/research/projects/${id}`, payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function deleteResearchProject(token: string, id: string): Promise<void> {
  await api.delete(`/research/projects/${id}`, authConfig(token));
  clearApiCache();
}

export async function fetchPublications(
  params: PublicationListParams = {},
): Promise<PaginatedResearchResponse<Publication>> {
  return cachedGet<PaginatedResearchResponse<Publication>>("/research/publications", { params });
}

export async function fetchPublication(id: string): Promise<Publication> {
  return cachedGet<Publication>(`/research/publications/${id}`);
}

export async function createPublication(
  token: string,
  payload: PublicationPayload,
): Promise<Publication> {
  const { data } = await api.post<Publication>("/research/publications", payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function updatePublication(
  token: string,
  id: string,
  payload: Partial<PublicationPayload>,
): Promise<Publication> {
  const { data } = await api.put<Publication>(`/research/publications/${id}`, payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function deletePublication(token: string, id: string): Promise<void> {
  await api.delete(`/research/publications/${id}`, authConfig(token));
  clearApiCache();
}
