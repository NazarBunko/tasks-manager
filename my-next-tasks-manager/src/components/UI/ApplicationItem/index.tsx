"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import { Application } from "@/services/task";

interface ApplicationItemProps {
  application: Application;
  isTaskOpen: boolean;
  isOwner: boolean;
  assignedWorkerId: string | null;
  taskStatus: string;
  onAssign: (workerId: string, bidAmount: number) => void;
  onUnassign: () => void;
  workerRating: number | null;
}

const ApplicationItem: React.FC<ApplicationItemProps> = ({
  application,
  isTaskOpen,
  isOwner,
  assignedWorkerId,
  taskStatus,
  onAssign,
  onUnassign,
  workerRating,
}) => {
  const { t } = useTranslation();

  const isAssigned = application.worker_id === assignedWorkerId;
  const canAssign = isOwner && isTaskOpen;
  const isCompleted = taskStatus === "Completed";

  const renderStars = (rating: number | null) => {
    if (rating === null || rating === 0) {
      return (
        <span className="text-xs text-gray-400 ml-2">
          ({t("no_ratings") || "No ratings"})
        </span>
      );
    }

    return (
      <div className="flex items-center ml-2">
        <span className="text-[#FFD700] text-sm">★</span>
        <span className="text-xs text-gray-500 ml-1 font-medium">
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  const getStatusInfo = (
    status: Application["status"],
    isAssigned: boolean
  ) => {
    if (isAssigned || isCompleted) {
      const colorClass = isCompleted
        ? "text-[#012333] bg-gray-100"
        : "text-[#012333] bg-[#50FFA1]/20";
      const textKey = isCompleted ? "status_completed" : "status_assigned";
      return { colorClass, textKey };
    }
    switch (status) {
      case "pending":
        return {
          colorClass: "text-yellow-700 bg-yellow-50",
          textKey: "status_pending",
        };
      case "accepted":
        return {
          colorClass: "text-[#012333] bg-[#50FFA1]/20",
          textKey: "status_assigned",
        };
      case "rejected":
        return {
          colorClass: "text-red-700 bg-red-50",
          textKey: "status_rejected",
        };
      default:
        return {
          colorClass: "text-gray-500 bg-gray-50",
          textKey: "status_status",
        };
    }
  };

  const statusDisplay = getStatusInfo(application.status, isAssigned);

  const renderActionButtons = () => {
    if (!isOwner) {
      return (
        <div
          className={`px-2 py-1 rounded text-xs font-bold ${statusDisplay.colorClass}`}
        >
          {t(statusDisplay.textKey) || statusDisplay.textKey}
        </div>
      );
    }

    if (isCompleted && isAssigned) {
      return (
        <div className="flex items-center px-3 py-1 bg-gray-200 rounded text-xs font-medium text-[#012333]">
          <span>{t("status_completed") || "Completed"}</span>
        </div>
      );
    }

    if (isAssigned && !isCompleted) {
      return (
        <button
          onClick={onUnassign}
          className="px-3 py-1 bg-red-600 text-white rounded text-sm font-bold hover:bg-red-700 transition"
        >
          {t("action_unassign") || "Unassign"}
        </button>
      );
    }

    if (canAssign && !assignedWorkerId) {
      return (
        <button
          onClick={() =>
            onAssign(application.worker_id, application.bid_amount)
          }
          className="flex items-center px-3 py-1 bg-[#50FFA1] text-[#012333] rounded text-sm font-bold hover:bg-[#40ee90] transition"
        >
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {t("action_assign") || "Assign"}
        </button>
      );
    }

    return (
      <div
        className={`px-2 py-1 rounded text-xs font-bold ${statusDisplay.colorClass}`}
      >
        {t(statusDisplay.textKey) || statusDisplay.textKey}
      </div>
    );
  };

  return (
    <div
      className={`flex justify-between items-center p-4 hover:bg-gray-50 transition border-b border-gray-100 last:border-0 ${
        isAssigned ? "bg-green-50/50" : ""
      }`}
    >
      <div className="flex-1 mr-4">
        <div className="flex items-center mb-1">
          <span className="font-medium text-[#012333] text-base">
            {application.worker_username}
          </span>
          {renderStars(workerRating)}
        </div>
        <div className="text-sm text-gray-500">
          {t("label_bid") || "Bid"}:{" "}
          <span className="font-bold text-[#012333]">
            ${application.bid_amount.toFixed(2)}
          </span>
        </div>
        {application.message && (
          <p className="text-xs text-gray-400 mt-1 line-clamp-1 italic">
            &quot;{application.message}&quot;
          </p>
        )}
      </div>

      <div className="shrink-0">{renderActionButtons()}</div>
    </div>
  );
};

export default ApplicationItem;