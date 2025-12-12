import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { fetchBrowseTasks } from "@/services/browse";
import type { Task } from "@/types/task";
import type { ActiveFilters } from "@/components/browse/HeaderBrowse";

export const useBrowse = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { accessToken } = useAuthStore();

  const initialSearchQuery = searchParams.get("search") || "";
  const initialCategoryParam = searchParams.get("category");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({
    categories: initialCategoryParam ? [Number(initialCategoryParam)] : [],
  });

  const [sortBy, setSortBy] = useState<"budget" | "created_at">("created_at");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const loadTasks = useCallback(async () => {
    if (!accessToken) return [];

    try {
      const data = await fetchBrowseTasks({
        searchQuery,
        categoryIds: activeFilters.categories,
        sortBy,
        sortDirection,
      });
      return data;
    } catch (error) {
      throw error;
    }
  }, [activeFilters, searchQuery, sortBy, sortDirection, accessToken]);

  useEffect(() => {
    let ignore = false;

    const executeLoad = async () => {
      if (!accessToken) return;

      setLoading(true);
      setHasError(false);

      try {
        const data = await loadTasks();

        if (!ignore) {
          setTasks(data);
        }
      } catch {
        if (!ignore) {
          setTasks([]);
          setHasError(true);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    executeLoad();

    return () => {
      ignore = true;
    };
  }, [loadTasks, accessToken]);

  const handleTaskClick = (taskId: number) => {
    router.push(`/tasks/${taskId}`);
  };

  return {
    tasks,
    loading,
    hasError,
    searchQuery,
    setSearchQuery,
    activeFilters,
    setActiveFilters,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    handleTaskClick,
  };
};