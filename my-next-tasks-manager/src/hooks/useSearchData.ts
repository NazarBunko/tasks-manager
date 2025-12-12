import { useState, useCallback } from 'react';
import { QUICK_CATEGORIES_LIST } from '@/constants/quickCategoriesList';
import { useAuthStore } from '@/store/auth.store';

const useSearchData = () => {
  const [searchText, setSearchText] = useState('');
  
  const { user } = useAuthStore();

  const quickCategories = QUICK_CATEGORIES_LIST;

  const username = user?.username || '';

  const handleSearchButtonPress = useCallback(() => {
    console.log('Searching for:', searchText);
  }, [searchText]);

  const handleQuickCategoryPress = useCallback((categoryName: string) => {
    setSearchText(categoryName);
    console.log(`Quick category selected: ${categoryName}`);
  }, []);

  return {
    username,
    searchText,
    setSearchText,
    handleSearchButtonPress,
    quickCategories,
    handleQuickCategoryPress,
  };
};

export default useSearchData;