import React from 'react';
import { useTranslation } from 'react-i18next';

interface MyTasksHeaderProps {
    onCreatePress: () => void;
    userRole: 'Employer' | 'Worker' | undefined;
}

const MyTasksHeader: React.FC<MyTasksHeaderProps> = ({ onCreatePress, userRole }) => {
    const { t } = useTranslation();
    
    return (
        <div className="bg-[#012333] shadow-md">
            <div className="mx-auto max-w-5xl px-8 py-4 pb-0 flex justify-between items-center">
                <h1 className="text-3xl font-extrabold text-white mt-4 text-bold">
                    {t('my_tasks') || 'Мої Завдання'}
                </h1>
                
                {userRole === 'Employer' && (
                    <button 
                        onClick={onCreatePress}
                        className="flex items-center space-x-1 bg-[#50FFA1] hover:bg-[#50FFA1] text-[#012333] font-bold py-2 px-4 rounded-lg shadow-md transition duration-200 text-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        <span>{t('create') || 'Створити'}</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default MyTasksHeader;