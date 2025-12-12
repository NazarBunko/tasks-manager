"use client";

import { createPortal } from "react-dom";
import * as z from "zod";
import React from "react";
import { Task } from "@/types/task";
import { Category } from "@/types/category";
import { useAuthStore } from "@/store/auth.store";

interface User {
  id: string;
}

interface ZodIssue {
  message: string;
  path: (string | number)[];
}

interface HandleSaveTaskProps {
  title: string;
  description: string;
  budget: string;
  location: string;
  deadlineDate: Date | null;
  selectedCategoryId: number | null;
  isEditing: boolean;
  taskToEdit?: Task;
  currentUser: User;
  isEmployer: boolean;
  t: (key: string) => string;
  onSave: () => void;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setValidationErrors: React.Dispatch<React.SetStateAction<ZodIssue[]>>;
}

interface InitializeFormProps {
  isVisible: boolean;
  taskToEdit?: Task;
  t: (key: string) => string;
  mounted: React.MutableRefObject<boolean>;
  setDataLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setValidationErrors: React.Dispatch<React.SetStateAction<ZodIssue[]>>;
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  setBudget: React.Dispatch<React.SetStateAction<string>>;
  setLocation: React.Dispatch<React.SetStateAction<string>>;
  setDeadlineDate: React.Dispatch<React.SetStateAction<Date | null>>;
  setSelectedCategoryId: React.Dispatch<React.SetStateAction<number | null>>;
  setSelectedCategoryName: React.Dispatch<React.SetStateAction<string>>;
}

export const customAlert = (title: string, message: string) => {
  window.alert(`${title}\n${message}`);
};

export const initializeForm = async ({
  isVisible,
  taskToEdit,
  t,
  mounted,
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
}: InitializeFormProps) => {
  if (!isVisible) return;

  setDataLoading(true);
  setValidationErrors([]);

  try {
    const res = await fetch("http://localhost:3001/categories");
    if (!res.ok) throw new Error("Failed to fetch categories");
    const data = await res.json();

    if (!mounted.current) return;

    const fetchedCategories = (data as Category[]) || [];
    setCategories(fetchedCategories);

    const categoryPlaceholder = t("category_select") || "Select category";

    if (taskToEdit) {
      setTitle(taskToEdit.title ?? "");
      setDescription(taskToEdit.description ?? "");
      setBudget(taskToEdit.budget?.toString() ?? "");
      setLocation(taskToEdit.location || "");
      setDeadlineDate(
        taskToEdit.deadline ? new Date(taskToEdit.deadline) : null
      );

      const currentCat = fetchedCategories.find(
        (c) => c.id === taskToEdit.category_id
      );
      setSelectedCategoryId(taskToEdit.category_id);
      setSelectedCategoryName(currentCat?.name || categoryPlaceholder);
    } else {
      setTitle("");
      setDescription("");
      setBudget("");
      setLocation("");
      setDeadlineDate(null);

      if (fetchedCategories.length > 0) {
        setSelectedCategoryId(fetchedCategories[0].id);
        setSelectedCategoryName(fetchedCategories[0].name);
      } else {
        setSelectedCategoryId(null);
        setSelectedCategoryName(categoryPlaceholder);
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    setDataLoading(false);
  }
};

export const handleSaveTask = async ({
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
}: HandleSaveTaskProps) => {
  if (!currentUser || !isEmployer || !selectedCategoryId) {
    customAlert(
      t("error") || "Error",
      t("error_employer_category") ||
        "Select a category and ensure you are an employer."
    );
    return;
  }

  const dataToValidate = {
    title: title.trim(),
    description: description.trim(),
    budget: parseFloat(budget),
    location: location.trim() || null,
    deadline: deadlineDate ? deadlineDate.toISOString() : null,
    category_id: selectedCategoryId,
  };

  const titleMin =
    t("validation_title_min") || "Title must contain at least 5 characters.";
  const descriptionMin =
    t("validation_description_min") ||
    "Description must contain at least 20 characters.";
  const budgetPositive =
    t("validation_budget_positive") || "Budget must be a positive number.";
  const categoryRequired =
    t("validation_category_required") || "Select a category.";

  const LocalTaskSchema = z.object({
    title: z.string().min(5, titleMin),
    description: z.string().min(20, descriptionMin),
    budget: z.number().positive(budgetPositive),
    location: z.string().nullable(),
    deadline: z.string().nullable(),
    category_id: z.number().int().positive(categoryRequired),
  });

  const result = LocalTaskSchema.safeParse(dataToValidate);

  if (!result.success) {
    setValidationErrors(result.error.issues as ZodIssue[]);
    customAlert(
      t("error_validation") || "Validation Error",
      result.error.issues.map((i) => i.message).join("\n")
    );
    return;
  }
  setValidationErrors([]);
  setLoading(true);

  const taskData = result.data;
  const token = useAuthStore.getState().accessToken;

  try {
    let url = "http://localhost:3001/tasks";
    let method = "POST";

    if (isEditing && taskToEdit) {
      url = `http://localhost:3001/tasks/${taskToEdit.id}`;
      method = "PATCH";
    }

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(taskData),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to save task");
    }

    customAlert(
      t("success") || "Success",
      isEditing
        ? t("success_task_updated") || "Task updated successfully!"
        : t("success_task_created") || "Task created successfully!"
    );
    onSave();
  } catch (error) {
    customAlert(
      t("error") || "Error",
      `${t("error_save_task") || "Failed to save task"}`
    );
  } finally {
    setLoading(false);
  }
};

export const handleCategorySelect = (
  id: number,
  name: string,
  setSelectedCategoryId: React.Dispatch<React.SetStateAction<number | null>>,
  setSelectedCategoryName: React.Dispatch<React.SetStateAction<string>>,
  setIsCategoryPickerVisible: React.Dispatch<React.SetStateAction<boolean>>
) => {
  setSelectedCategoryId(id);
  setSelectedCategoryName(name);
  setIsCategoryPickerVisible(false);
};

export const handleDateChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  t: (key: string) => string,
  setDeadlineDate: React.Dispatch<React.SetStateAction<Date | null>>
) => {
  const date = e.target.valueAsDate;
  if (date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date >= today) {
      setDeadlineDate(date);
    } else {
      customAlert(
        t("date_error") || "Date Error",
        t("date_error_past") || "Deadline cannot be in the past."
      );
      setDeadlineDate(null);
      e.target.value = "";
    }
  } else {
    setDeadlineDate(null);
  }
};

export const getError = (field: string, validationErrors: ZodIssue[]) =>
  validationErrors.find((e) => e.path.includes(field));

export const ModalPortal = ({
  isVisible,
  children,
}: {
  isVisible: boolean;
  children: React.ReactNode;
}) => {
  if (!isVisible) return null;

  const portalRoot =
    typeof window !== "undefined"
      ? document.getElementById("portal-root") || document.body
      : null;

  if (!portalRoot) return children;

  return createPortal(children, portalRoot);
};
