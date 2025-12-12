"use client";

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface CategoryItemProps {
  iconUrl: string;
  name: string;
  categoryId: number; 
  onSelect?: (categoryId: number) => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ iconUrl, name, categoryId, onSelect }) => {
  const router = useRouter();

  const handleClick = () => {
    if (onSelect) {
      onSelect(categoryId);
    }

    router.push(`/browse?category=${categoryId}`);
  };

  return (
    <button 
      onClick={handleClick}
      type="button"
      className="group w-1/2 p-2"
    >
      <div className="w-full h-[150px] bg-white rounded-3xl flex flex-col items-center justify-center shadow-md p-4 transition duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
        
        <Image 
          src={iconUrl}
          alt={name}
          width={50}
          height={50}
        />
        
        <p className="text-base font-medium text-gray-700 mt-2 text-center max-w-full">
          {name}
        </p>
      </div>
    </button>
  );
};

export default CategoryItem;