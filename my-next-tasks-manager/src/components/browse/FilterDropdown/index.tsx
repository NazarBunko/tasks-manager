"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

interface ActiveFilters {
  categories: number[];
}

interface FilterDropdownProps {
  activeFilters: ActiveFilters;
  handleFilterChange: (categoryId: number) => void;
  onClose: () => void;
}

interface Category {
  id: number;
  name: string;
  nameKey: string | null;
}

export const FilterDropdown = ({
  activeFilters,
  handleFilterChange,
  onClose,
}: FilterDropdownProps) => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:3001/categories");
        if (res.ok) {
          const data = await res.json();
          setCategories(data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, []);

  return (
    <div className="absolute top-12 right-0 mt-1 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
      <div className="py-1 max-h-60 overflow-y-auto">
        {categories.map((cat) => {
          const selected = activeFilters.categories.includes(cat.id);
          const label = cat.nameKey ? t(cat.nameKey) : cat.name;

          return (
            <button
              key={cat.id}
              onClick={() => handleFilterChange(cat.id)}
              className={`flex justify-between items-center w-full px-4 py-2 text-sm font-medium ${
                selected
                  ? "bg-indigo-50 text-[#012333]"
                  : "text-[#012333] hover:bg-gray-100"
              }`}
            >
              <span>{label}</span>
              {selected && (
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