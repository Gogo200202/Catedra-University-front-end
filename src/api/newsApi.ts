import { api, authConfig, cachedGet, clearApiCache } from "./client.ts";

export interface LocalizedText {
  bg: string;
  en: string;
}

export interface NewsArticle {
  title: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  authors: string[];
}

export interface NewsIssue {
  _id: string;
  newspaperName: LocalizedText;
  issueDate: string;
  articles: NewsArticle[];
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResponse {
  data: NewsIssue[];
  pagination: Pagination;
}

export async function fetchNewsIssues(page = 1, limit = 5): Promise<PaginatedResponse> {
  return cachedGet<PaginatedResponse>("/news", { params: { page, limit } });
}

export async function fetchNewsIssue(id: string): Promise<NewsIssue> {
  return cachedGet<NewsIssue>(`/news/${id}`);
}

export async function createNewsIssue(
  token: string,
  payload: Partial<NewsIssue>,
): Promise<NewsIssue> {
  const { data } = await api.post<NewsIssue>("/news", payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function updateNewsIssue(
  token: string,
  id: string,
  payload: Partial<NewsIssue>,
): Promise<NewsIssue> {
  const { data } = await api.put<NewsIssue>(`/news/${id}`, payload, authConfig(token));
  clearApiCache();
  return data;
}

export async function deleteNewsIssue(token: string, id: string): Promise<{ message: string }> {
  const { data } = await api.delete<{ message: string }>(`/news/${id}`, authConfig(token));
  clearApiCache();
  return data;
}
