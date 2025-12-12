"use client";

import React, { useState } from "react";
import { FilterDropdown } from "../FilterDropdown";
import { SortDropdown } from "../SortDropdown";
import { useTranslation } from "react-i18next";

export interface ActiveFilters {
  categories: number[];
}

interface HeaderBrowseProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeFilters: ActiveFilters;
  setActiveFilters: React.Dispatch<React.SetStateAction<ActiveFilters>>;
  sortBy: "budget" | "created_at";
  setSortBy: React.Dispatch<React.SetStateAction<"budget" | "created_at">>;
  sortDirection: "asc" | "desc";
  setSortDirection: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
}

export default function HeaderBrowse({
  searchQuery,
  setSearchQuery,
  activeFilters,
  setActiveFilters,
  sortBy,
  setSortBy,
  sortDirection,
  setSortDirection,
}: HeaderBrowseProps) {
  const { t } = useTranslation();

  const [showSearch, setShowSearch] = useState(!!searchQuery);
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const toggleFilter = () => {
    setShowFilter((prev) => !prev);
    setShowSort(false);
  };

  const toggleSort = () => {
    setShowSort((prev) => !prev);
    setShowFilter(false);
  };

  const handleFilterChange = (categoryId: number) => {
    setActiveFilters((prev) => {
      const isSelected = prev.categories.includes(categoryId);
      const categories = isSelected
        ? prev.categories.filter((c) => c !== categoryId)
        : [...prev.categories, categoryId];

      return { categories };
    });
  };

  return (
    <div className="w-full bg-[#012333] pt-6 pb-6 border-b border-gray-200 shadow-sm">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-white">
            {t("header_browse_tasks") || "Browse Tasks"}
          </h1>
          <button
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border 
                bg-[#012333] text-[#50FFA1]' : 'bg-[#012333] text-[#50FFA1] hover:bg-[#012333]`}
            onClick={() => setShowSearch((prev) => !prev)}
          >
            {showSearch ? (
              <span>{t("hide_search") || "Hide search"}</span>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                {t("search") || "Search"}
              </>
            )}
          </button>
        </div>

        {showSearch && (
          <div className="mb-6 animate-in fade-in slide-in-from-top-2 duration-200">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("placeholder_search_tasks") || "Search tasks..."}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none focus:border-[#50FFA1] focus:ring-2 focus:ring-[#50FFA1]/50 transition-all"
            />
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <div className="relative">
            <button
              onClick={toggleFilter}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border 
                bg-[#012333] text-[#50FFA1]' : 'bg-[#012333] text-[#50FFA1] hover:bg-[#012333]`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              {t("filter") || "Filter"}
            </button>

            {showFilter && (
              <FilterDropdown
                activeFilters={activeFilters}
                handleFilterChange={handleFilterChange}
                onClose={() => setShowFilter(false)}
              />
            )}
          </div>

          <div className="relative">
            <button
              onClick={toggleSort}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border 
                bg-[#012333] text-[#50FFA1]' : 'bg-[#012333] text-[#50FFA1] hover:bg-[#012333]`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M3 12h12M3 18h9"></path>
              </svg>
              {t("sort") || "Sort"}
            </button>

            {showSort && (
              <SortDropdown
                sortBy={sortBy}
                sortDirection={sortDirection}
                handleSortSelect={(field, dir) => {
                  setSortBy(field);
                  setSortDirection(dir);
                  setShowSort(false);
                }}
                onClose={() => setShowSort(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
