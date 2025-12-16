import { apiClient } from "@/lib/api-client";

export interface DbCategory {
  id: number;
  name: string;
  iconUrl: string;
  nameKey: string;
}

export async function fetchCategories(): Promise<DbCategory[]> {
  const { data } = await apiClient.get<DbCategory[]>('/categories');
  return data;
}