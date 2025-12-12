"use client";

import React, { useRef, useState, useEffect } from 'react';
import NeedHelpCategoryItem from './NeedHelpCategoryItem';
import { QuickCategory } from '@/constants/quickCategoriesList';

interface NeedHelpCategoriesProps {
  quickCategories: QuickCategory[];
  handleQuickCategoryPress: (categoryName: string) => void;
}

const NeedHelpCategories: React.FC<NeedHelpCategoriesProps> = ({
  quickCategories,
  handleQuickCategoryPress,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  const handleScroll = () => {
    const element = scrollRef.current;
    if (!element) return;

    const isAtStart = element.scrollLeft < 5;
    const isAtEnd = element.scrollWidth - element.scrollLeft - element.clientWidth < 5;
    const canScroll = element.scrollWidth > element.clientWidth;

    setShowLeftFade(!isAtStart);
    setShowRightFade(!isAtEnd && canScroll);
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [quickCategories]);

  return (
    <div className="relative w-full max-w-xxxl mt-4 px-4">
      
      <div 
        ref={scrollRef} 
        onScroll={handleScroll}
        className="py-2 overflow-x-auto whitespace-nowrap scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex items-center space-x-2">
          {quickCategories.map((category) => (
            <NeedHelpCategoryItem
              key={category.id}
              category={category}
              onPress={handleQuickCategoryPress}
            />
          ))}
        </div>
      </div>

      {showRightFade && (
        <div className="absolute inset-y-0 right-4 w-12 pointer-events-none bg-linear-to-l from-[#012333] via-[#012333]/80 to-transparent z-10 transition-opacity duration-300"></div>
      )}
      
      {showLeftFade && (
        <div className="absolute inset-y-0 left-4 w-12 pointer-events-none bg-linear-to-r from-[#012333] via-[#012333]/80 to-transparent z-10 transition-opacity duration-300"></div>
      )}

    </div>
  );
};

export default NeedHelpCategories;