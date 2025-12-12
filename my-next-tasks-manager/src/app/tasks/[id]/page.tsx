"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/auth.store";
import TaskDetailHeader from "@/components/tasks/TaskDetailHeader/index";
import TaskDetailContent from "@/components/tasks/TaskDetailContent/index";
import CreateTaskModal from "@/components/modals/CreateTaskModal";
import ApplyModal from "@/components/modals/ApplyModal";
import RatingModal from "@/components/modals/RatingModal";
import { User } from "@/store/auth.store";
import { useTaskDetails } from "@/hooks/useTask";

export default function TaskDetailsPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useParams();
  const taskId = Number(params.id);
  const { user } = useAuthStore();

  const {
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
  } = useTaskDetails(taskId);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#012333]"></div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-white text-center">
        <p className="text-xl text-[#012333] mb-4">
          {t("task_not_found") || "Task not found."}
        </p>
        <button
          onClick={() => router.back()}
          className="text-[#50FFA1] bg-[#012333] px-4 py-2 rounded"
        >
          {t("back") || "Back"}
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TaskDetailHeader
        task={task}
        isOwner={isOwner}
        onGoBack={() => router.back()}
        onEdit={handleEditTask}
        onCancel={handleCancelTask}
        onReopen={handleReopenTask}
        onCompleted={() => handleCompletedAndRate()}
      />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 pb-24">
        <TaskDetailContent
          task={task}
          applications={applications}
          isOwner={isOwner}
          isWorker={isWorker}
          hasApplied={hasApplied}
          onApply={handleApply}
          onAssign={handleAssign}
          onUnassign={handleUnassign}
        />
      </main>

      {isApplyModalVisible && (
        <ApplyModal
          isVisible={isApplyModalVisible}
          taskBudget={task.budget}
          onClose={() => setIsApplyModalVisible(false)}
          onSubmit={handleSubmitApplicationAndClose}
          loading={loading}
        />
      )}

      {isEditModalVisible && (
        <CreateTaskModal
          isVisible={isEditModalVisible}
          taskToEdit={task}
          onClose={() => setIsEditModalVisible(false)}
          onSave={handleTaskSaved}
          currentUser={user}
          currentUserRole={currentUserProfile?.role as "Employer" | "Worker"}
        />
      )}

      {isRatingModalVisible && (
        <RatingModal
          isVisible={isRatingModalVisible}
          taskTitle={ratingTarget.taskTitle}
          taskId={ratingTarget.taskId}
          workerId={ratingTarget.workerId}
          onClose={() => setIsRatingModalVisible(false)}
          onSubmitRating={(_wid, rating) => handleSubmitRating(rating)}
          loading={loading}
        />
      )}
    </div>
  );
}