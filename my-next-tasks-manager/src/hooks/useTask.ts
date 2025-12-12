import { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/store/auth.store";
import { Task } from "@/types/task";
import { User } from "@/store/auth.store";
import { Application, TaskService } from "@/services/task";

export const useTaskDetails = (taskId: number) => {
  const { user, accessToken } = useAuthStore();
  const [task, setTask] = useState<Task | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserProfile, setCurrentUserProfile] = useState<User | null>(
    null
  );

  const [isApplyModalVisible, setIsApplyModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isRatingModalVisible, setIsRatingModalVisible] = useState(false);
  const [ratingTarget, setRatingTarget] = useState({
    taskId: 0,
    workerId: "",
    taskTitle: "",
  });

  const fetchDetails = useCallback(async () => {
    if (!accessToken) return;

    setLoading(true);

    if (user?.id) {
      const { profile } = await TaskService.getUserProfile(user.id);
      setCurrentUserProfile(profile);
    }

    const {
      task: fetchedTask,
      applications: fetchedApps,
    } = await TaskService.fetchTaskDetails(taskId);

    if (fetchedTask) setTask(fetchedTask);
    if (fetchedApps) setApplications(fetchedApps);

    setLoading(false);
  }, [taskId, user, accessToken]);

  useEffect(() => {
    const fetch = async () => {
      fetchDetails();
    }
    
    fetch();
  }, [fetchDetails]);

  const isOwner = user?.id === task?.employer_id;

  const isWorker =
    currentUserProfile?.role === "Worker" || user?.role === "Worker";

  const hasApplied =
    (task?.applied_worker_ids &&
      user?.id &&
      task.applied_worker_ids.includes(user.id)) ||
    applications.some((app) => app.worker_id === user?.id);

  const handleApply = () => {
    setIsApplyModalVisible(true);
  };

  const handleSubmitApplicationAndClose = async (bid: number, msg: string) => {
    if (!user) return;
    setLoading(true);
    const res = await TaskService.submitApplication(taskId, user.id, bid, msg);
    if (res.success) {
      setIsApplyModalVisible(false);
      fetchDetails();
    } else {
      alert(res.error);
    }
    setLoading(false);
  };

  const handleEditTask = () => {
    setIsEditModalVisible(true);
  };

  const handleAssign = async (workerId: string, bidAmount: number) => {
    if (!confirm("Are you sure you want to assign this worker?")) return;
    setLoading(true);
    const res = await TaskService.assignWorker(taskId, workerId, bidAmount);
    if (res.success) {
      fetchDetails();
    } else {
      alert("Failed to assign worker");
    }
    setLoading(false);
  };

  const handleUnassign = async () => {
    if (
      !confirm(
        "Are you sure you want to unassign the worker? Task will be re-opened."
      )
    )
      return;
    if (!task?.worker_id) return;

    setLoading(true);
    const res = await TaskService.unassignWorker(taskId, task.worker_id);
    if (res.success) {
      fetchDetails();
    } else {
      alert("Failed to unassign");
    }
    setLoading(false);
  };

  const handleReopenTask = async () => {
    if (!confirm("Reopen this task?")) return;
    setLoading(true);
    const res = await TaskService.reopenTask(taskId);
    if (res.success) {
      fetchDetails();
    } else {
      alert("Failed to reopen");
    }
    setLoading(false);
  };

  const handleCancelTask = async () => {
    if (!confirm("Cancel this task?")) return;
    setLoading(true);
    const res = await TaskService.cancelTask(taskId);
    if (res.success) {
      fetchDetails();
    } else {
      alert("Failed to cancel");
    }
    setLoading(false);
  };

  const handleCompletedAndRate = async (
    targetWorkerId?: string,
    targetTaskId?: number,
    targetTaskTitle?: string
  ) => {
    const wId = targetWorkerId || task?.worker_id;
    if (!wId) return;

    if (task?.status !== "Completed") {
      if (!confirm("Mark task as completed?")) return;
      setLoading(true);
      const res = await TaskService.completeTask(taskId, wId);
      setLoading(false);
      if (!res.success) {
        alert("Failed to complete task");
        return;
      }
      await fetchDetails();
    }

    setRatingTarget({
      taskId: targetTaskId || taskId,
      workerId: wId,
      taskTitle: targetTaskTitle || task?.title || "",
    });
    setIsRatingModalVisible(true);
  };

  const handleSubmitRating = async (rating: number) => {
    if (!ratingTarget.workerId) return;
    setLoading(true);
    const res = await TaskService.submitRating(ratingTarget.workerId, rating);
    if (res.success) {
      setIsRatingModalVisible(false);
      alert("Rating submitted!");
      fetchDetails();
    } else {
      alert("Failed to submit rating");
    }
    setLoading(false);
  };

  const handleTaskSaved = () => {
    setIsEditModalVisible(false);
    fetchDetails();
  };

  return {
    task,
    applications,
    loading,
    currentUserProfile,
    isOwner,
    isWorker,
    hasApplied,
    isApplyModalVisible,
    setIsApplyModalVisible,
    isEditModalVisible,
    setIsEditModalVisible,
    isRatingModalVisible,
    setIsRatingModalVisible,
    ratingTarget,
    handleApply,
    handleEditTask,
    handleSubmitApplicationAndClose,
    handleAssign,
    handleUnassign,
    handleReopenTask,
    handleCancelTask,
    handleCompletedAndRate,
    handleSubmitRating,
    handleTaskSaved,
  };
};