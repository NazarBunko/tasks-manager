import { useState, useEffect, useRef } from "react";
import { User } from "@/store/auth.store";
import { Task } from "@/types/task";
import { Category } from "@/types/category";
import {
  handleSaveTask,
  handleCategorySelect,
  handleDateChange,
  getError,
  initializeForm,
} from "@/services/create-task";
import { customAlert } from "@/utils/notification";

interface UseCreateTaskProps {
  isVisible: boolean;
  taskToEdit?: Task;
  currentUser: User | null;
  currentUserRole: "Employer" | "Worker" | undefined;
  onSave: () => void;
  t: (key: string) => string;
}

interface ZodIssue {
  message: string;
  path: (string | number)[];
}

export const useCreateTask = ({
  isVisible,
  taskToEdit,
  currentUser,
  currentUserRole,
  onSave,
  t,
}: UseCreateTaskProps) => {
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

  const saveTask = async () => {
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

  const onCategorySelect = (id: number, name: string) => {
    handleCategorySelect(
      id,
      name,
      setSelectedCategoryId,
      setSelectedCategoryName,
      setIsCategoryPickerVisible
    );
  };

  const onDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleDateChange(e, t, setDeadlineDate);
  };

  const getFieldError = (field: string) => getError(field, validationErrors);

  const toggleCategoryPicker = () => {
    setIsCategoryPickerVisible((prev) => !prev);
  };

  return {
    categories,
    title,
    setTitle,
    description,
    setDescription,
    budget,
    setBudget,
    location,
    setLocation,
    deadlineDate,
    validationErrors,
    selectedCategoryId,
    selectedCategoryName,
    isCategoryPickerVisible,
    loading,
    dataLoading,
    isEditing,
    saveTask,
    onCategorySelect,
    onDateChange,
    getFieldError,
    toggleCategoryPicker,
    setIsCategoryPickerVisible,
  };
};
