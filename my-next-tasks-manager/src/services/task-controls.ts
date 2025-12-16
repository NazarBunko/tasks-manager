import { apiClient } from "@/lib/api-client";
import { Task } from "@/types/task";

interface FetchTasksParams {
  status?: string;
  sortBy?: "budget" | "created_at";
  sortDirection?: "asc" | "desc";
}

export const fetchAllTasks = async ({
  status,
  sortBy,
  sortDirection,
}: FetchTasksParams): Promise<Task[]> => {
  try {
    const { data } = await apiClient.get<Task[]>("/tasks", {
      params: {
        status: status !== "all" ? status : undefined,
        sortBy,
        sortDirection,
      },
    });

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchMyTasks = async ({
  status,
  sortBy,
  sortDirection,
}: FetchTasksParams): Promise<Task[]> => {
  try {
    const { data } = await apiClient.get<Task[]>("/tasks/my", {
      params: {
        status: status !== "all" ? status : undefined,
        sortBy,
        sortDirection,
      },
    });

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
