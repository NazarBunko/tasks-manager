"use client";

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

interface RatingModalProps {
    isVisible: boolean;
    taskTitle: string;
    taskId: number;
    workerId: string;
    onClose: () => void;
    onSubmitRating: (workerId: string, rating: number, comment: string) => void;
    loading: boolean;
}

const RatingModal: React.FC<RatingModalProps> = ({
    isVisible,
    taskTitle,
    workerId,
    onClose,
    onSubmitRating,
    loading,
}) => {
    const { t } = useTranslation();
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    if (!isVisible) return null;

    const handleSubmit = () => {
        if (rating === 0) {
            alert(t('rating_error_select') || 'Please select a star rating.');
            return;
        }
        if (comment.trim().length > 0 && comment.trim().length < 5) {
             alert(t('rating_error_comment_min') || 'Comment must be at least 5 characters long.');
             return;
        }
        
        onSubmitRating(workerId, rating, comment.trim()); 
    };

    const content = (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
                <h2 className="text-2xl font-bold text-[#012333] text-center mb-1">{t('rating_header') || 'Rate Worker'}</h2>
                <p className="text-sm text-gray-500 text-center mb-6">
                    {t('rating_for_worker') || 'Rating for'} ({taskTitle})
                </p>

                <div className="flex justify-center space-x-2 mb-6">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                            key={starValue}
                            onClick={() => setRating(starValue)}
                            disabled={loading}
                            className={`text-4xl transition transform hover:scale-110 ${starValue <= rating ? 'text-[#50FFA1]' : 'text-gray-300'}`}
                        >
                            ★
                        </button>
                    ))}
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-[#012333] mb-1">{t('rating_comment_label') || 'Comment (Optional)'}</label>
                    <textarea
                        className="w-full border border-gray-300 text-black rounded-lg p-3 text-sm focus:ring-[#50FFA1] focus:border-[#50FFA1] resize-none h-24"
                        onChange={(e) => setComment(e.target.value)}
                        value={comment}
                        placeholder={t('rating_placeholder_comment') || 'Provide feedback...'}
                        disabled={loading}
                    />
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 py-3 rounded-lg font-bold bg-gray-200 text-[#012333] hover:bg-gray-300 transition"
                    >
                        {t('action_cancel') || 'Cancel'}
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || rating === 0}
                        className="flex-1 py-3 rounded-lg font-bold bg-[#50FFA1] text-[#012333] hover:bg-[#40ee90] transition disabled:opacity-50"
                    >
                        {loading ? '...' : t('action_submit_rating') || 'Submit Rating'}
                    </button>
                </div>
            </div>
        </div>
    );

    if (typeof document === 'undefined') return null;
    return createPortal(content, document.body);
};

export default RatingModal;