'use client';

import React from 'react';
import useSearchData from '@/hooks/useSearchData';
import NeedHelpSection from '@/components/home/NeedHelpSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import MainHeader from '@/components/UI/MainHeader';
import { QuickCategory } from '@/constants/quickCategoriesList';

export default function Home() {
  const {
    username,
    searchText,
    setSearchText,
    handleSearchButtonPress,
    quickCategories,
    handleQuickCategoryPress,
  } = useSearchData();

  const handleCategorySelect = (categoryId: number) => {
    console.log('Category selected:', categoryId);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white font-sans">
      
      <MainHeader />

      <div className="w-full">
        <NeedHelpSection
          username={username}
          searchText={searchText}
          setSearchText={setSearchText}
          handleSearchButtonPress={handleSearchButtonPress}
          quickCategories={quickCategories as unknown as QuickCategory[]}
          handleQuickCategoryPress={handleQuickCategoryPress}
        />

        <CategoriesSection handleCategorySelect={handleCategorySelect} />
      </div>

    </div>
  );
}
