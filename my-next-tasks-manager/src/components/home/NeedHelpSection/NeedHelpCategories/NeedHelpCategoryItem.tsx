"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
import { QuickCategory } from '@/constants/quickCategoriesList';

interface NeedHelpCategoryItemProps {
  category: QuickCategory;
  onPress: (categoryName: string) => void;
}

const NeedHelpCategoryItem: React.FC<NeedHelpCategoryItemProps> = ({ category, onPress }) => {
  const { t } = useTranslation();
  
  const translatedLabel = t(category.key);

  return (
    <button
      className="bg-transparent border border-white rounded-full py-1.5 px-4 h-[40px] flex items-center justify-center transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
      onClick={() => onPress(translatedLabel)}
      type="button"
    >
      <span className="text-white font-medium text-sm whitespace-nowrap">
        {translatedLabel}
      </span>
    </button>
  );
};

export default NeedHelpCategoryItem;