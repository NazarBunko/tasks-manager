'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

export default function CategoriesSectionLayout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();

  return (
    <section className="py-8 w-full bg-white">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="mt-[32px] ml-[32px]">
          <h2 className="text-[30px] font-bold text-black">
            {t("need_something_done")}
          </h2>
          <p className="text-[18px] mt-[4px] text-gray-600">
            {t("browse_top_categories")}
          </p>
        </div>

        {children}
      </div>
    </section>
  );
}