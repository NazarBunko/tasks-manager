import { apiClient } from "@/lib/api-client";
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

export const TaskService = {
  async getUserProfile(userId: string) {
    try {
      const { data } = await apiClient.get("/users/me");
      return { profile: data, error: null };
    } catch (error) {
      return { profile: null, error };
    }
  },

  async fetchTaskDetails(taskId: number) {
    try {
      const { data: taskData } = await apiClient.get(`/tasks/${taskId}`);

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
        try {
          const { data: appsData } = await apiClient.get<BackendApplication[]>(
            `/applications/task/${taskId}`
          );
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
        } catch (e) {
          console.error(e);
        }
      } else if (
        currentUser &&
        mappedTask.applied_worker_ids.includes(currentUser.id)
      ) {
        try {
          const { data: appsData } = await apiClient.get<BackendApplication[]>(
            `/applications/task/${taskId}`
          );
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
        } catch (e) {
          console.error(e);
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
      const { data } = await apiClient.post("/applications", {
        taskId,
        bidAmount: Number(bidAmount),
        message,
      });

      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error,
      };
    }
  },

  async assignWorker(taskId: number, workerId: string, bidAmount: number) {
    try {
      const { data: apps } = await apiClient.get<BackendApplication[]>(
        `/applications/task/${taskId}`
      );

      const targetApp = apps.find((a) => a.workerId === workerId);

      if (!targetApp) return { success: false, error: "Application not found" };

      await apiClient.patch(`/applications/${targetApp.id}/accept`);

      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async unassignWorker(taskId: number, currentWorkerId: string) {
    try {
      await apiClient.patch(`/tasks/${taskId}`, {
        status: "Open",
        worker_id: null,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async reopenTask(taskId: number) {
    try {
      await apiClient.patch(`/tasks/${taskId}/reopen`);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async cancelTask(taskId: number) {
    try {
      await apiClient.patch(`/tasks/${taskId}`, {
        status: "Cancelled",
      });
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async completeTask(taskId: number, workerId: string) {
    try {
      await apiClient.patch(`/tasks/${taskId}`, {
        status: "Completed",
      });
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },

  async submitRating(workerId: string, rating: number) {
    try {
      await apiClient.post(`/users/${workerId}/rate`, { rating });
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  },
};
