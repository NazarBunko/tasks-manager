"use client";

import { apiClient } from "@/lib/api-client";
import { Task } from "@/types/task";

interface User {
  id: string;
}

interface FetchUserRoleProps {
  user: User | null;
  setUserRole: (role: "Employer" | "Worker" | undefined) => void;
  mounted: boolean;
}

interface FetchMyTasksProps {
  user: User | null;
  setLoading: (loading: boolean) => void;
  setTasks: (tasks: Task[]) => void;
  activeStatusFilter: string;
  sortBy: "budget" | "created_at";
  sortDirection: "asc" | "desc";
}

export const fetchUserRole = async ({
  user,
  setUserRole,
  mounted,
}: FetchUserRoleProps) => {
  if (!user) {
    if (mounted) setUserRole(undefined);
    return;
  }

  try {
    const { data } = await apiClient.get("/users/me");

    if (mounted) {
      setUserRole(data.role);
    }
  } catch (error) {
    console.error("Failed to fetch user role:", error);
    if (mounted) setUserRole(undefined);
  }
};

export const fetchMyTasks = async ({
  user,
  setLoading,
  setTasks,
  activeStatusFilter,
  sortBy,
  sortDirection,
}: FetchMyTasksProps) => {
  if (!user) {
    setTasks([]);
    setLoading(false);
    return;
  }

  setLoading(true);

  try {
    const { data } = await apiClient.get<Task[]>("/tasks/my", {
      params: {
        status: activeStatusFilter !== "all" ? activeStatusFilter : undefined,
        sortBy,
        sortDirection,
      },
    });

    setTasks(data);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    setTasks([]);
  } finally {
    setLoading(false);
  }
};
