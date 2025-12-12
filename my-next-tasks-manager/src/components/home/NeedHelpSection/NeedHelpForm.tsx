"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
import { MdArrowForward } from 'react-icons/md';
import { useRouter } from 'next/navigation';

interface NeedHelpFormProps {
  searchText: string;
  setSearchText: (text: string) => void;
  handleSearchButtonPress?: () => void;
}

const NeedHelpForm: React.FC<NeedHelpFormProps> = ({
  searchText,
  setSearchText,
  handleSearchButtonPress,
}) => {
  const { t } = useTranslation();
  const router = useRouter();

  const onSearchSubmit = () => {
    if (handleSearchButtonPress) {
      handleSearchButtonPress();
    }

    if (searchText.trim()) {
      router.push(`/browse?search=${encodeURIComponent(searchText)}`);
    } else {
      router.push('/browse');
    }
  };

  return (
    <form 
      className="flex flex-col items-center mt-[24px] px-4" 
      onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
    >
      <div className="w-4/5 max-w-xxxl mb-[16px]">
        <input
          className="h-[100px] w-full bg-white rounded-md text-center text-base text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#50FFA1]"
          placeholder={t('placeholder_need_done') || '"In a few words, what do you need done?"'}
          onChange={(e) => setSearchText(e.target.value)}
          value={searchText}
          type="text"
        />
      </div>

      <button
        className="flex items-center justify-center w-4/5 max-w-md h-[50px] bg-[#50FFA1] rounded-full mt-[16px] mb-[8px] transition-colors duration-200 hover:bg-[#40E0A1] focus:outline-none focus:ring-4 focus:ring-[#50FFA1] focus:ring-opacity-50"
        onClick={onSearchSubmit}
        type="submit"
      >
        <div className="flex items-center justify-center">
          <span className="font-bold text-[#012333] text-[18px] mr-30">
            {t('action_get_something_done') || "Get Something Done"}
          </span>
          <MdArrowForward
            size={40}
            className="text-[#012333] ml-20"
          />
        </div>
      </button>
    </form>
  );
};

export default NeedHelpForm;