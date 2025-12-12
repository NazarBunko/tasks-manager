'use client';

import { Task } from "@/types/task";
import { useAuthStore } from "@/store/auth.store";

interface User {
  id: string;
}

interface FetchUserRoleProps {
  user: User | null;
  setUserRole: (role: 'Employer' | 'Worker' | undefined) => void;
  mounted: boolean;
}

interface FetchMyTasksProps {
  user: User | null;
  setLoading: (loading: boolean) => void;
  setTasks: (tasks: Task[]) => void;
  activeStatusFilter: string;
  sortBy: 'budget' | 'created_at';
  sortDirection: 'asc' | 'desc';
}

export const fetchUserRole = async ({ user, setUserRole, mounted }: FetchUserRoleProps) => {
  if (!user) {
    if (mounted) setUserRole(undefined);
    return;
  }

  const token = useAuthStore.getState().accessToken;

  try {
    const res = await fetch('http://localhost:3001/users/me', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch user role');
    }

    const data = await res.json();

    if (mounted) {
      setUserRole(data.role);
    }
  } catch (error) {
    console.error("Failed to fetch user role:", error);
    if (mounted) setUserRole(undefined);
  }
};

export const fetchMyTasks = async ({ user, setLoading, setTasks, activeStatusFilter, sortBy, sortDirection }: FetchMyTasksProps) => {
  if (!user) {
    setTasks([]);
    setLoading(false);
    return;
  }
  
  setLoading(true);
  const token = useAuthStore.getState().accessToken;

  try {
    const params = new URLSearchParams();
    
    if (activeStatusFilter !== "all") {
      params.append('status', activeStatusFilter);
    }
    
    if (sortBy) {
      params.append('sortBy', sortBy);
      params.append('sortDirection', sortDirection);
    }

    const res = await fetch(`http://localhost:3001/tasks/my?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error('Failed to fetch tasks');
    }
    
    const data = await res.json();
    setTasks(data);
    
  } catch (error) {
    console.error("Error fetching tasks:", error);
    setTasks([]);
  } finally {
    setLoading(false);
  }
};