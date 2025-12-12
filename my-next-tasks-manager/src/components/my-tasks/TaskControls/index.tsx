import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface TaskControlsProps {
    activeStatusFilter: string;
    setActiveStatusFilter: (status: string) => void;
    sortBy: 'budget' | 'created_at';
    setSortBy: (field: 'budget' | 'created_at') => void;
    sortDirection: 'asc' | 'desc';
    setSortDirection: (direction: 'asc' | 'desc') => void;
    closeAnyDropdown: () => void;
}

interface StatusDropdownProps {
    activeStatusFilter: string;
    setActiveStatusFilter: (status: string) => void;
    setFilterDropdownVisible: React.Dispatch<React.SetStateAction<boolean>>;
    closeAnyDropdown: () => void;
}

interface SortDropdownProps {
    sortBy: 'budget' | 'created_at';
    setSortBy: (field: 'budget' | 'created_at') => void;
    sortDirection: 'asc' | 'desc';
    setSortDirection: (direction: 'asc' | 'desc') => void;
    setSortDropdownVisible: React.Dispatch<React.SetStateAction<boolean>>;
    closeAnyDropdown: () => void;
}

const StatusFilterDropdown = ({ activeStatusFilter, setActiveStatusFilter, setFilterDropdownVisible, closeAnyDropdown }: StatusDropdownProps) => {
    const { t } = useTranslation();
    const statuses = ['all', 'Open', 'Applied', 'Assigned', 'Completed', 'Cancelled'];

    const handleStatusSelect = (status: string) => {
        setActiveStatusFilter(status);
        setFilterDropdownVisible(false);
        closeAnyDropdown();
    };

    return (
        <div className="absolute top-12 left-0 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
            <div className="py-1">
                {statuses.map(status => {
                    const selected = activeStatusFilter === status;
                    return (
                        <button
                            key={status}
                            onClick={() => handleStatusSelect(status)}
                            className={`flex justify-between items-center w-full px-4 py-2 text-sm font-medium ${
                                selected ? 'bg-indigo-50 text-[#012333]' : 'text-[#012333] hover:bg-gray-100'
                            }`}
                        >
                            <span>{t(`status_${status.toLowerCase()}`) || status.charAt(0).toUpperCase() + status.slice(1)}</span>
                            {selected && (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

const SortDropdown = ({ sortBy, sortDirection, setSortBy, setSortDirection, setSortDropdownVisible, closeAnyDropdown }: SortDropdownProps) => {
    const { t } = useTranslation();
    const isOptionActive = (field: 'budget' | 'created_at', direction: 'asc' | 'desc') => sortBy === field && sortDirection === direction;

    const handleSortSelect = (field: 'budget' | 'created_at', direction: 'asc' | 'desc') => {
        setSortBy(field);
        setSortDirection(direction);
        setSortDropdownVisible(false);
        closeAnyDropdown();
    };

    const sortOptions = [
        { field: 'created_at', direction: 'desc', labelKey: 'sort_date_newest', defaultLabel: 'Дата (Новіші)' },
        { field: 'created_at', direction: 'asc', labelKey: 'sort_date_oldest', defaultLabel: 'Дата (Старіші)' },
        { field: 'budget', direction: 'desc', labelKey: 'sort_price_hightolow', defaultLabel: 'Ціна (Від більшої)' },
        { field: 'budget', direction: 'asc', labelKey: 'sort_price_lowtohigh', defaultLabel: 'Ціна (Від меншої)' },
    ]

    return (
        <div className="absolute top-12 right-0 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
            <div className="py-1">
                {sortOptions.map(option => (
                    <button
                        key={`${option.field}-${option.direction}`}
                        onClick={() => handleSortSelect(option.field as 'budget' | 'created_at', option.direction as 'asc' | 'desc')}
                        className={`flex justify-between items-center w-full px-4 py-2 text-sm font-medium ${
                            isOptionActive(option.field as 'budget' | 'created_at', option.direction as 'asc' | 'desc') ? 'bg-indigo-50 text-[#012333]' : 'text-[#012333] hover:bg-gray-100'
                        }`}
                    >
                        <span>{t(option.labelKey) || option.defaultLabel}</span>
                        {isOptionActive(option.field as 'budget' | 'created_at', option.direction as 'asc' | 'desc') && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};


const TaskControls: React.FC<TaskControlsProps> = ({ 
    activeStatusFilter, setActiveStatusFilter,
    sortBy, setSortBy,
    sortDirection, setSortDirection,
    closeAnyDropdown
}) => {
    const { t } = useTranslation();
    const [filterDropdownVisible, setFilterDropdownVisible] = useState(false);
    const [sortDropdownVisible, setSortDropdownVisible] = useState(false);

    const toggleFilter = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFilterDropdownVisible(prev => !prev);
        setSortDropdownVisible(false);
    };

    const toggleSort = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSortDropdownVisible(prev => !prev);
        setFilterDropdownVisible(false);
    };

    return (
        <div className="relative bg-[#012333] shadow-sm border-b border-gray-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-end space-x-3">
                
                <div className="relative">
                    <button 
                        onClick={toggleFilter} 
                        className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border ${
                            filterDropdownVisible ? 'bg-[#012333] text-[#50FFA1]' : 'bg-[#012333] text-[#50FFA1] hover:bg-[#012333]'
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                        </svg>
                        {t('filter') || 'Фільтр'}
                    </button>
                    {filterDropdownVisible && (
                        <StatusFilterDropdown 
                            activeStatusFilter={activeStatusFilter}
                            setActiveStatusFilter={setActiveStatusFilter}
                            setFilterDropdownVisible={setFilterDropdownVisible}
                            closeAnyDropdown={closeAnyDropdown}
                        />
                    )}
                </div>

                <div className="relative">
                    <button 
                        onClick={toggleSort} 
                        className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border ${
                            sortDropdownVisible ? 'bg-[#012333] text-[#50FFA1]' : 'bg-[#012333] text-[#50FFA1] hover:bg-[#012333]'
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M3 12h12M3 18h9"></path>
                        </svg>
                        {t('sort') || 'Сортування'}
                    </button>
                    {sortDropdownVisible && (
                        <SortDropdown 
                            sortBy={sortBy}
                            setSortBy={setSortBy}
                            sortDirection={sortDirection}
                            setSortDirection={setSortDirection}
                            setSortDropdownVisible={setSortDropdownVisible}
                            closeAnyDropdown={closeAnyDropdown}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskControls;