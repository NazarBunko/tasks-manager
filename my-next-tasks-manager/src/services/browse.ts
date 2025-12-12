import { Task } from "@/types/task";
import { useAuthStore } from "@/store/auth.store";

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
  const token = useAuthStore.getState().accessToken;
  const params = new URLSearchParams();

  params.append("status", "Open");
  params.append("sortBy", sortBy);
  params.append("sortDirection", sortDirection);

  if (searchQuery) {
    params.append("searchQuery", searchQuery);
  }

  if (categoryIds.length > 0) {
    params.append("categoryIds", categoryIds.join(","));
  }

  try {
    const res = await fetch(`http://localhost:3001/tasks?${params.toString()}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch browse tasks");
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};