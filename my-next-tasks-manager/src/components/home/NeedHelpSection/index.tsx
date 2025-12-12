import React from 'react';
import { useTranslation } from 'react-i18next';
import NeedHelpForm from './NeedHelpForm';
import NeedHelpCategories from './NeedHelpCategories';
import { QuickCategory } from '@/constants/quickCategoriesList';

interface NeedHelpSectionProps {
  username: string;
  searchText: string;
  setSearchText: (text: string) => void;
  handleSearchButtonPress: () => void;
  quickCategories: QuickCategory[];
  handleQuickCategoryPress: (categoryName: string) => void;
}

const NeedHelpSection: React.FC<NeedHelpSectionProps> = ({
  username,
  searchText,
  setSearchText,
  handleSearchButtonPress,
  quickCategories,
  handleQuickCategoryPress,
}) => {
  const { t } = useTranslation();

  return (
    <section className="bg-[#012333] pt-[32px] pb-6 w-full">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="pr-4">
          <p className="text-[18px] mt-[16px] text-white">
            {username && `${t('greeting_hello') || "Hello"}, ${username}`}
          </p>
          <h1 className="text-[40px] font-bold mt-[32px] text-white leading-none">
            {t('need_help_title') || "Need help? Get it done."}
          </h1>
        </div>

        <NeedHelpForm
          searchText={searchText}
          setSearchText={setSearchText}
          handleSearchButtonPress={handleSearchButtonPress}
        />

        <NeedHelpCategories
          quickCategories={quickCategories}
          handleQuickCategoryPress={handleQuickCategoryPress}
        />
        
      </div>
    </section>
  );
};

export default NeedHelpSection;