import { Task } from "@/types/task";
import { useAuthStore } from "@/store/auth.store";

export interface Application {
  id: number;
  task_id: number;
  worker_id: string;
  worker_username: string;
  bid_amount: number;
  message?: string;
  status: "pending" | "accepted" | "rejected";
  worker_rating?: number | null;
  has_been_rated?: boolean;
}

interface BackendApplication {
  id: number;
  taskId: number;
  workerId: string;
  bidAmount: number | string;
  message?: string;
  status: "pending" | "accepted" | "rejected";
  worker: {
    username: string | null;
    averageRating: number | null;
  } | null;
}

const getHeaders = () => {
  const token = useAuthStore.getState().accessToken;
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const TaskService = {
  async getUserProfile(userId: string) {
    try {
      const res = await fetch("http://localhost:3001/users/me", {
        method: "GET",
        headers: getHeaders(),
      });

      if (!res.ok) {
        return { profile: null, error: "Failed to fetch profile" };
      }

      const data = await res.json();
      return { profile: data, error: null };
    } catch (error) {
      return { profile: null, error };
    }
  },

  async fetchTaskDetails(taskId: number) {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: "GET",
        headers: getHeaders(),
      });

      if (!res.ok) throw new Error("Failed to fetch task");

      const taskData = await res.json();

      const mappedTask: Task = {
        ...taskData,
        category_id: taskData.categoryId || taskData.category_id,
        employer_id: taskData.employerId || taskData.employer_id,
        worker_id: taskData.workerId || taskData.worker_id,
        created_at: taskData.createdAt || taskData.created_at,
        applied_worker_ids:
          taskData.appliedWorkerIds || taskData.applied_worker_ids || [],
        category: taskData.category,
      };

      let applications: Application[] = [];
      const currentUser = useAuthStore.getState().user;

      if (currentUser && currentUser.id === mappedTask.employer_id) {
        const appsRes = await fetch(
          `http://localhost:3001/applications/task/${taskId}`,
          {
            method: "GET",
            headers: getHeaders(),
          }
        );

        if (appsRes.ok) {
          const appsData: BackendApplication[] = await appsRes.json();
          applications = appsData.map((app) => ({
            id: app.id,
            task_id: app.taskId,
            worker_id: app.workerId,
            bid_amount: Number(app.bidAmount),
            message: app.message,
            status: app.status,
            worker_username: app.worker?.username || "Unknown",
            worker_rating: app.worker?.averageRating || 0,
            has_been_rated: false,
          }));
        }
      } else if (
        currentUser &&
        mappedTask.applied_worker_ids.includes(currentUser.id)
      ) {
        const appsRes = await fetch(
          `http://localhost:3001/applications/task/${taskId}`,
          {
            method: "GET",
            headers: getHeaders(),
          }
        );

        if (appsRes.ok) {
          const appsData: BackendApplication[] = await appsRes.json();
          const myApp = appsData.find((app) => app.workerId === currentUser.id);

          if (myApp) {
            applications = [
              {
                id: myApp.id,
                task_id: myApp.taskId,
                worker_id: myApp.workerId,
                bid_amount: Number(myApp.bidAmount),
                message: myApp.message,
                status: myApp.status,
                worker_username: myApp.worker?.username || "Unknown",
                worker_rating: myApp.worker?.averageRating || 0,
                has_been_rated: false,
              },
            ];
          }
        }
      }

      return { task: mappedTask, applications, error: null };
    } catch (error) {
      console.error(error);
      return { task: null, applications: [], error };
    }
  },

  async getCategoryNameById(categoryId: number) {
    return null;
  },

  async submitApplication(
    taskId: number,
    workerId: string,
    bidAmount: number,
    message: string
  ) {
    try {
      const res = await fetch("http://localhost:3001/applications", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          taskId,
          bidAmount: Number(bidAmount),
          message,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        return { success: false, error: error.message };
      }

      const data = await res.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error };
    }
  },

  async assignWorker(taskId: number, workerId: string, bidAmount: number) {
    try {
      const appsRes = await fetch(
        `http://localhost:3001/applications/task/${taskId}`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      const apps: BackendApplication[] = await appsRes.json();
      const targetApp = apps.find((a) => a.workerId === workerId);

      if (!targetApp) return { success: false, error: "Application not found" };

      const res = await fetch(
        `http://localhost:3001/applications/${targetApp.id}/accept`,
        {
          method: "PATCH",
          headers: getHeaders(),
        }
      );

      if (!res.ok) throw new Error("Failed to assign");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async unassignWorker(taskId: number, currentWorkerId: string) {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({
          status: "Open",
          worker_id: null,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async reopenTask(taskId: number) {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}/reopen`, {
        method: "PATCH",
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error("Failed");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async cancelTask(taskId: number) {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({
          status: "Cancelled",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async completeTask(taskId: number, workerId: string) {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${taskId}`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({
          status: "Completed",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async submitRating(workerId: string, rating: number) {
    try {
      const res = await fetch(`http://localhost:3001/users/${workerId}/rate`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ rating }),
      });
      if (!res.ok) throw new Error("Failed");
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },
};