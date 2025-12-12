"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  
  const currentLanguage = i18n.language?.split('-')[0] || 'en';

  const changeLanguage = (lng: 'uk' | 'en') => {
    if (currentLanguage !== lng) {
      i18n.changeLanguage(lng);
    }
  };

  return (
    <div className="mt-6 mb-8 p-4 bg-gray-100 rounded-lg">
      <p className="mb-3 text-base font-medium text-[#012333]">
        {t('settings_language') || 'Language'}:
      </p>
      
      <div className="flex flex-row justify-between gap-3">
        <button
          type="button"
          onClick={() => changeLanguage('uk')}
          className={`flex-1 py-2 px-1 rounded-md border text-sm font-medium transition-all duration-200 ${
            currentLanguage === 'uk'
              ? 'bg-[#012333] border-[#012333] text-white shadow-md'
              : 'bg-white border-gray-300 text-[#012333] hover:bg-gray-50'
          }`}
        >
          Українська
        </button>

        <button
          type="button"
          onClick={() => changeLanguage('en')}
          className={`flex-1 py-2 px-1 rounded-md border text-sm font-medium transition-all duration-200 ${
            currentLanguage === 'en'
              ? 'bg-[#012333] border-[#012333] text-white shadow-md'
              : 'bg-white border-gray-300 text-[#012333] hover:bg-gray-50'
          }`}
        >
          English
        </button>
      </div>
    </div>
  );
}