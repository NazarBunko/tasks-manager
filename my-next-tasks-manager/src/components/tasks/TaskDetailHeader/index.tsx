"use client";

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Task } from "@/types/task";

interface TaskDetailHeaderProps {
  task: Task | null;
  isOwner: boolean;
  onGoBack: () => void;
  onEdit: () => void;
  onCancel: () => void;
  onReopen: () => void;
  onCompleted: () => void;
}

const TaskDetailHeader: React.FC<TaskDetailHeaderProps> = ({
  task,
  isOwner,
  onGoBack,
  onEdit,
  onCancel,
  onReopen,
  onCompleted,
}) => {
  const { t } = useTranslation();
  const [menuVisible, setMenuVisible] = useState(false);

  const isCancelled = task?.status === "Cancelled";
  const isCompleted = task?.status === "Completed";
  const isAssigned = task?.status === "Assigned";

  return (
    <div className="bg-[#012333] pt-6 pb-4 px-4 shadow-md sticky top-0 z-40">
      <div className="max-w-5xl mx-auto flex justify-between items-center relative">
        <button
          onClick={onGoBack}
          className="p-2 text-[#50FFA1] hover:bg-white/10 rounded-full transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>

        <h1 className="text-xl font-bold text-white absolute left-1/2 transform -translate-x-1/2">
          {t("header_task_details") || "Task Details"}
        </h1>

        {isOwner && (
          <div className="relative">
            <button
              onClick={() => setMenuVisible(!menuVisible)}
              className="p-2 text-[#50FFA1] hover:bg-white/10 rounded-full transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button>

            {menuVisible && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuVisible(false)}
                ></div>
                <div className="absolute right-0 top-12 w-56 bg-white rounded-lg shadow-xl z-50 py-1 border border-gray-100 overflow-hidden">
                  {isCancelled || isCompleted ? (
                    <button
                      onClick={() => {
                        setMenuVisible(false);
                        onReopen();
                      }}
                      className="block w-full text-left px-4 py-3 text-sm text-[#012333] hover:bg-gray-50 font-medium transition"
                    >
                      {t("action_reopen_task") || "Reopen Task"}
                    </button>
                  ) : (
                    <>
                      {!isAssigned && (
                        <button
                          onClick={() => {
                            setMenuVisible(false);
                            onEdit();
                          }}
                          className="block w-full text-left px-4 py-3 text-sm text-[#012333] hover:bg-gray-50 font-medium transition border-b border-gray-50"
                        >
                          {t("action_edit_task") || "Edit Task"}
                        </button>
                      )}

                      {!isAssigned && (
                        <button
                          onClick={() => {
                            setMenuVisible(false);
                            onCancel();
                          }}
                          className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 font-medium transition border-b border-gray-50"
                        >
                          {t("action_cancel_task") || "Cancel Task"}
                        </button>
                      )}

                      {isAssigned && (
                        <button
                          onClick={() => {
                            setMenuVisible(false);
                            onCompleted();
                          }}
                          className="block w-full text-left px-4 py-3 text-sm text-green-600 hover:bg-green-50 font-medium transition"
                        >
                          {t("action_completed_task") || "Mark as Completed"}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}
        {!isOwner && <div className="w-10"></div>}
      </div>
    </div>
  );
};

export default TaskDetailHeader;