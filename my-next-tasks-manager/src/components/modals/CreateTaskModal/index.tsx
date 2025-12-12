"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { User } from "@/store/auth.store";
import { Task } from "@/types/task";
import { Category } from "@/types/category";
import {
  handleSaveTask,
  handleCategorySelect,
  handleDateChange,
  getError,
  initializeForm,
  customAlert,
} from "@/services/create-task";

const Portal = ({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const init = async () => {
      setMounted(true);
    };

    init();

    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  if (typeof document === "undefined") return null;

  return createPortal(children, document.body);
};

interface ZodIssue {
  message: string;
  path: (string | number)[];
}

interface CreateTaskModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: () => void;
  taskToEdit?: Task;
  currentUser: User | null;
  currentUserRole: "Employer" | "Worker" | undefined;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isVisible,
  onClose,
  onSave,
  taskToEdit,
  currentUser,
  currentUserRole,
}) => {
  const { t } = useTranslation();
  const mountedRef = useRef(true);

  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [deadlineDate, setDeadlineDate] = useState<Date | null>(null);
  const [validationErrors, setValidationErrors] = useState<ZodIssue[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [selectedCategoryName, setSelectedCategoryName] = useState("");
  const [isCategoryPickerVisible, setIsCategoryPickerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  const isEditing = !!taskToEdit;
  const isEmployer = currentUserRole === "Employer";

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVisible]);

  useEffect(() => {
    mountedRef.current = true;
    if (isVisible) {
      initializeForm({
        isVisible,
        taskToEdit,
        t,
        mounted: mountedRef,
        setDataLoading,
        setValidationErrors,
        setCategories,
        setTitle,
        setDescription,
        setBudget,
        setLocation,
        setDeadlineDate,
        setSelectedCategoryId,
        setSelectedCategoryName,
      });
    }

    return () => {
      mountedRef.current = false;
    };
  }, [isVisible, taskToEdit, t]);

  const handleSave = async () => {
    if (!currentUser) {
      customAlert(
        t("error") || "Error",
        t("error_login_required") || "Please log in to create a task."
      );
      return;
    }

    await handleSaveTask({
      title,
      description,
      budget,
      location,
      deadlineDate,
      selectedCategoryId,
      isEditing,
      taskToEdit,
      currentUser,
      isEmployer,
      t,
      onSave,
      setLoading,
      setValidationErrors,
    });
  };

  const handleLocalCategorySelect = (id: number, name: string) => {
    handleCategorySelect(
      id,
      name,
      setSelectedCategoryId,
      setSelectedCategoryName,
      setIsCategoryPickerVisible
    );
  };

  const handleLocalDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleDateChange(e, t, setDeadlineDate);
  };

  const getLocalError = (field: string) => getError(field, validationErrors);

  if (!isVisible) return null;

  return (
    <Portal>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-all duration-300">
        <div className="absolute inset-0" onClick={onClose}></div>

        <div
          className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-white z-10 shrink-0">
            <h2 className="text-xl font-bold text-[#012333]">
              {isEditing
                ? t("header_edit_task") || "Edit Task"
                : t("header_create_task") || "Create New Task"}
            </h2>
            <button
              onClick={onClose}
              disabled={loading}
              className="p-1 rounded-full text-gray-500 hover:bg-gray-100 transition duration-150"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto p-5 flex-1 custom-scrollbar">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSave();
              }}
              className="space-y-4"
            >
              <div className="relative z-20">
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_category") || "Category"}
                </label>
                <button
                  type="button"
                  className="w-full flex justify-between items-center border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-700 hover:border-[#012333] transition duration-150"
                  onClick={() => setIsCategoryPickerVisible((prev) => !prev)}
                  disabled={dataLoading || loading}
                >
                  <span className="text-base truncate">
                    {dataLoading
                      ? t("loading") || "Loading..."
                      : selectedCategoryName}
                  </span>
                  <svg
                    className={`w-5 h-5 transition-transform shrink-0 ${
                      isCategoryPickerVisible ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>
                {isCategoryPickerVisible && (
                  <div className="absolute top-full mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-300 rounded-lg shadow-lg z-30">
                    {categories.map((cat) => (
                      <button
                        type="button"
                        key={cat.id}
                        className={`flex justify-between items-center w-full px-4 py-2 text-sm hover:bg-indigo-50 text-left ${
                          selectedCategoryId === cat.id
                            ? "bg-indigo-100 text-[#012333] font-semibold"
                            : "text-gray-700"
                        }`}
                        onClick={() =>
                          handleLocalCategorySelect(cat.id, cat.name)
                        }
                      >
                        <span>{cat.name}</span>
                        {selectedCategoryId === cat.id && (
                          <svg
                            className="w-4 h-4 text-[#012333]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
                {getLocalError("category_id") && (
                  <p className="text-xs text-red-500 mt-1">
                    {getLocalError("category_id")?.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_title") || "Task Title"}
                </label>
                <input
                  className={`w-full border rounded-lg px-4 py-2 text-gray-900 placeholder:text-gray-500 transition duration-150 outline-none focus:ring-1 focus:ring-[#012333] focus:border-[#012333] ${
                    getLocalError("title")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder={t("placeholder_title") || "e.g. Paint the room"}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                />
                {getLocalError("title") && (
                  <p className="text-xs text-red-500 mt-1">
                    {getLocalError("title")?.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_description") || "Description"}
                </label>
                <textarea
                  className={`w-full border rounded-lg px-4 py-2 text-gray-900 placeholder:text-gray-500 transition duration-150 outline-none focus:ring-1 focus:ring-[#012333] focus:border-[#012333] resize-none ${
                    getLocalError("description")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder={
                    t("placeholder_description") || "Detailed description..."
                  }
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  maxLength={500}
                />
                {getLocalError("description") && (
                  <p className="text-xs text-red-500 mt-1">
                    {getLocalError("description")?.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_location") || "Location"}
                </label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 placeholder:text-gray-500 transition duration-150 outline-none focus:ring-1 focus:ring-[#012333] focus:border-[#012333]"
                  placeholder={t("placeholder_location") || "City, Address"}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  maxLength={150}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_deadline") || "Deadline"}
                </label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 transition duration-150 outline-none focus:ring-1 focus:ring-[#012333] focus:border-[#012333]"
                    value={
                      deadlineDate
                        ? deadlineDate.toISOString().split("T")[0]
                        : ""
                    }
                    onChange={handleLocalDateChange}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#012333] mb-1">
                  {t("label_budget") || "Budget (USD)"}
                </label>
                <input
                  className={`w-full border rounded-lg px-4 py-2 text-gray-900 placeholder:text-gray-500 transition duration-150 outline-none focus:ring-1 focus:ring-[#012333] focus:border-[#012333] ${
                    getLocalError("budget")
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder={t("placeholder_budget") || "e.g. 500"}
                  value={budget}
                  onChange={(e) =>
                    setBudget(e.target.value.replace(/[^0-9.]/g, ""))
                  }
                  inputMode="numeric"
                />
                {getLocalError("budget") && (
                  <p className="text-xs text-red-500 mt-1">
                    {getLocalError("budget")?.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#012333] hover:bg-[#003347] text-white font-bold py-3 rounded-lg flex items-center justify-center transition duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading || dataLoading}
              >
                {loading || dataLoading ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                ) : (
                  <span className="text-lg">
                    {isEditing
                      ? t("action_update_task") || "UPDATE TASK"
                      : t("action_publish_task") || "PUBLISH TASK"}
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Portal>
  );
};

export default CreateTaskModal;
