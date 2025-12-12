"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import MyTasksHeader from "@/components/my-tasks/MyTasksHeader";
import TaskControls from "@/components/my-tasks/TaskControls";
import CreateTaskModal from "@/components/modals/CreateTaskModal";
import TaskComponent from "@/components/UI/TaskComponent";
import { useAuthStore } from "@/store/auth.store";
import { fetchUserRole, fetchMyTasks } from "@/services/my-tasks";
import { Task } from "@/types/task";

type UserRole = "Employer" | "Worker" | undefined;

export default function MyTasksScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuthStore();

  const [userRole, setUserRole] = useState<UserRole>(undefined);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined);

  const [activeStatusFilter, setActiveStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"budget" | "created_at">("created_at");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const loadTasks = useCallback(async () => {
    await fetchMyTasks({
      user,
      setLoading,
      setTasks,
      activeStatusFilter,
      sortBy,
      sortDirection,
    });
  }, [user, activeStatusFilter, sortBy, sortDirection]);

  useEffect(() => {
    let mounted = true;
    fetchUserRole({ user, setUserRole, mounted });
    return () => {
      mounted = false;
    };
  }, [user]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleTaskSaved = () => {
    setIsModalVisible(false);
    setTaskToEdit(undefined);
    loadTasks();
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setTaskToEdit(undefined);
  };

  const handleCreatePress = () => {
    setTaskToEdit(undefined);
    setIsModalVisible(true);
  };

  const handleTaskPress = (taskId: number) => {
    router.push(`/tasks/${taskId}`);
  };

  const closeAnyDropdown = () => {};

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col"
      onClick={closeAnyDropdown}
    >
      <MyTasksHeader onCreatePress={handleCreatePress} userRole={userRole} />

      <TaskControls
        activeStatusFilter={activeStatusFilter}
        setActiveStatusFilter={setActiveStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
        closeAnyDropdown={closeAnyDropdown}
      />

      <div className="flex-1 p-4 max-w-5xl mx-auto w-full">
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <svg
              className="animate-spin h-8 w-8 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        ) : tasks.length === 0 ? (
          <p className="text-center mt-8 text-gray-500 text-lg">
            {user
              ? t("mytasks_no_active") || "No active tasks found."
              : t("mytasks_login_required") || "Please log in to view tasks."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="cursor-pointer hover:shadow-md transition-shadow duration-200 rounded-xl"
                onClick={() => handleTaskPress(task.id)}
              >
                <TaskComponent task={task} />
              </div>
            ))}
          </div>
        )}
      </div>

      <CreateTaskModal
        isVisible={isModalVisible}
        onClose={handleCloseModal}
        onSave={handleTaskSaved}
        taskToEdit={taskToEdit}
        currentUser={user}
        currentUserRole={userRole}
      />
    </div>
  );
}
