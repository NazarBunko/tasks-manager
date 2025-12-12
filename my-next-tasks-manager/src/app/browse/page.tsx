"use client";

import React, { Suspense } from "react";
import { useTranslation } from "react-i18next";
import HeaderBrowse from "@/components/browse/HeaderBrowse";
import TaskComponent from "@/components/UI/TaskComponent";
import { useBrowse } from "@/hooks/useBrowse";

function BrowseContent() {
  const { t } = useTranslation();
  const {
    tasks,
    loading,
    hasError,
    searchQuery,
    setSearchQuery,
    activeFilters,
    setActiveFilters,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    handleTaskClick,
  } = useBrowse();

  const renderBody = () => {
    if (hasError) {
      return (
        <div className="py-20 text-center text-red-500">
          {t("failed_to_load_tasks") ||
            "Failed to load tasks. Please try again."}
        </div>
      );
    }

    if (loading) {
      return (
        <div className="flex items-center justify-center py-20">
          <span className="text-gray-500">
            {t("loading") || "Loading tasks..."}
          </span>
        </div>
      );
    }

    if (tasks.length === 0) {
      return (
        <div className="py-20 text-center text-gray-500">
          {t("no_tasks_found") || "No tasks found"}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="cursor-pointer"
            onClick={() => handleTaskClick(task.id)}
          >
            <TaskComponent task={task} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <HeaderBrowse
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeFilters={activeFilters}
        setActiveFilters={setActiveFilters}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
      />
      <div className="mx-auto mt-6 max-w-5xl px-4 pb-20">{renderBody()}</div>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <BrowseContent />
    </Suspense>
  );
}
