import { apiClient } from "@/lib/api-client";
import { Task } from "@/types/task";

export interface FetchBrowseTasksParams {
  searchQuery: string;
  categoryIds: number[];
  sortBy: "budget" | "created_at";
  sortDirection: "asc" | "desc";
}

export const fetchBrowseTasks = async ({
  searchQuery,
  categoryIds,
  sortBy,
  sortDirection,
}: FetchBrowseTasksParams): Promise<Task[]> => {
  try {
    const { data } = await apiClient.get<Task[]>("/tasks", {
      params: {
        status: "Open",
        sortBy,
        sortDirection,
        searchQuery: searchQuery || undefined,
        categoryIds: categoryIds.length > 0 ? categoryIds.join(",") : undefined,
      },
    });

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};