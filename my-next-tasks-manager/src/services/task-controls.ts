import { Task } from "@/types/task";
import { useAuthStore } from "@/store/auth.store";

interface FetchTasksParams {
  status?: string;
  sortBy?: 'budget' | 'created_at';
  sortDirection?: 'asc' | 'desc';
}

export const fetchAllTasks = async ({ status, sortBy, sortDirection }: FetchTasksParams): Promise<Task[]> => {
  const token = useAuthStore.getState().accessToken;
  const params = new URLSearchParams();

  if (status && status !== 'all') {
    params.append('status', status);
  }
  
  if (sortBy) {
    params.append('sortBy', sortBy);
  }
  
  if (sortDirection) {
    params.append('sortDirection', sortDirection);
  }

  try {
    const res = await fetch(`http://localhost:3001/tasks?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch tasks');
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchMyTasks = async ({ status, sortBy, sortDirection }: FetchTasksParams): Promise<Task[]> => {
  const token = useAuthStore.getState().accessToken;
  const params = new URLSearchParams();

  if (status && status !== 'all') {
    params.append('status', status);
  }
  
  if (sortBy) {
    params.append('sortBy', sortBy);
  }
  
  if (sortDirection) {
    params.append('sortDirection', sortDirection);
  }

  try {
    const res = await fetch(`http://localhost:3001/tasks/my?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch user tasks');
    }

    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};