"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { Task } from "@/types/task";
import { Application } from "@/services/task";
import ApplicationItem from "@/components/UI/ApplicationItem";

interface TaskDetailContentProps {
  task: Task;
  applications: Application[];
  isOwner: boolean;
  isWorker: boolean;
  hasApplied: boolean;
  onApply: () => void;
  onAssign: (workerId: string, bidAmount: number) => void;
  onUnassign: () => void;
}

const TaskDetailContent: React.FC<TaskDetailContentProps> = ({
  task,
  applications,
  isOwner,
  isWorker,
  hasApplied,
  onApply,
  onAssign,
  onUnassign,
}) => {
  const { t } = useTranslation();

  const assignedApplication = applications.find(
    (app) => app.worker_id === task?.worker_id
  );
  const otherApplications = applications.filter(
    (app) => app.worker_id !== task?.worker_id
  );
  const sortedApplications: Application[] = assignedApplication
    ? [assignedApplication, ...otherApplications]
    : applications;

  const formattedDeadline = task.deadline
    ? new Date(task.deadline).toLocaleDateString()
    : t("not_specified") || "Not specified";

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-[#012333] mb-2">{task.title}</h2>
        <p className="text-gray-600 mb-6 text-base leading-relaxed">
          {task.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="font-semibold mr-2 text-[#012333]">
              {t("label_budget") || "Budget"}:
            </span>
            ${task.budget.toFixed(2)}
          </div>

          {task.finalBudget && (
            <div className="flex items-center text-green-600">
              <span className="font-semibold mr-2">
                {t("label_final_budget") || "Final Budget"}:
              </span>
              ${task.finalBudget.toFixed(2)}
            </div>
          )}

          <div className="flex items-center">
            <span className="font-semibold mr-2 text-[#012333]">
              {t("label_status") || "Status"}:
            </span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium ${
                task.status === "Open"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {t(`status_${task.status.toLowerCase()}`) || task.status}
            </span>
          </div>

          {task.location && (
            <div className="flex items-center">
              <span className="font-semibold mr-2 text-[#012333]">
                {t("label_location") || "Location"}:
              </span>
              {task.location}
            </div>
          )}

          {task.deadline && (
            <div className="flex items-center">
              <span className="font-semibold mr-2 text-[#012333]">
                {t("label_deadline") || "Deadline"}:
              </span>
              {formattedDeadline}
            </div>
          )}
        </div>
      </div>

      {task.status === "Open" && isWorker && (
        <button
          onClick={onApply}
          disabled={hasApplied}
          className={`w-full py-3 rounded-lg font-bold text-center transition ${
            hasApplied
              ? "bg-[#50FFA1] bg-opacity-50 text-[#012333] cursor-not-allowed"
              : "bg-[#50FFA1] hover:bg-[#40ee90] text-[#012333] shadow-md hover:shadow-lg"
          }`}
        >
          {hasApplied
            ? t("action_application_submitted") || "APPLICATION SUBMITTED"
            : t("action_apply_to_task") || "APPLY TO TASK"}
        </button>
      )}

      <div>
        <h3 className="text-lg font-bold text-[#012333] border-b border-gray-100 pb-2 mb-4">
          {t("section_worker_applications") || "Worker Applications"} (
          {applications.length})
        </h3>

        {applications.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            {t("no_applications") || "No applications yet."}
          </p>
        ) : (
          <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-100">
            {sortedApplications.map((app) => (
              <ApplicationItem
                key={app.id}
                application={app}
                isTaskOpen={task.status === "Open"}
                isOwner={isOwner}
                assignedWorkerId={task.worker_id}
                taskStatus={task.status}
                onAssign={onAssign}
                onUnassign={onUnassign}
                workerRating={app.worker_rating || null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetailContent;