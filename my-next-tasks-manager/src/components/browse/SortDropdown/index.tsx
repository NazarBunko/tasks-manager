"use client";

import React from "react";
import { useTranslation } from "react-i18next";

interface SortDropdownProps {
  sortBy: "budget" | "created_at";
  sortDirection: "asc" | "desc";
  handleSortSelect: (
    field: "budget" | "created_at",
    direction: "asc" | "desc"
  ) => void;
  onClose?: () => void;
}

export const SortDropdown = ({
  sortBy,
  sortDirection,
  handleSortSelect,
  onClose,
}: SortDropdownProps) => {
  const { t } = useTranslation();

  const isOptionActive = (
    field: "budget" | "created_at",
    direction: "asc" | "desc"
  ) => sortBy === field && sortDirection === direction;

  const options = [
    {
      label: t("sort_date_newest") || "Date Newest",
      field: "created_at",
      direction: "desc",
    },
    {
      label: t("sort_date_oldest") || "Date Oldest",
      field: "created_at",
      direction: "asc",
    },
    {
      label: t("sort_price_hightolow") || "Price High to Low",
      field: "budget",
      direction: "desc",
    },
    {
      label: t("sort_price_lowtohigh") || "Price Low to High",
      field: "budget",
      direction: "asc",
    },
  ];

  return (
    <div className="absolute top-12 right-0 mt-1 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
      <div className="py-1">
        {options.map((opt) => {
          const active = isOptionActive(
            opt.field as "budget" | "created_at",
            opt.direction as "asc" | "desc"
          );
          return (
            <button
              key={`${opt.field}-${opt.direction}`}
              onClick={() =>
                handleSortSelect(
                  opt.field as "budget" | "created_at",
                  opt.direction as "asc" | "desc"
                )
              }
              className={`flex justify-between items-center w-full px-4 py-2 text-sm font-medium ${
                active
                  ? "bg-indigo-50 text-[#012333]"
                  : "text-[#012333] hover:bg-gray-100"
              }`}
            >
              <span>{opt.label}</span>
              {active && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};