'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchCategories, DbCategory } from '@/services/categories';
import CategoryItem from '@/components/UI/CategoryItem';

interface CategoriesSectionProps {
  handleCategorySelect: (categoryId: number) => void;
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({ handleCategorySelect }) => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState<DbCategory[]>([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    loadCategories();
  }, []);

  const translatedCategories = categories.map(cat => ({
    id: cat.id,
    icon_url: cat.iconUrl,
    name: t(cat.nameKey),
  }));
  
  return (
    <div className="mt-[32px] flex flex-wrap justify-center sm:px-4 lg:px-66 pb-[150px] bg-white">
      {translatedCategories.map((item) => (
        <CategoryItem
          key={item.id}
          iconUrl={item.icon_url}
          name={item.name}
          categoryId={item.id}
          onSelect={handleCategorySelect}
        />
      ))}
    </div>
  );
};

export default CategoriesSection;
