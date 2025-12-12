"use client";

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/auth.store';
import { MessagesService } from '@/services/messages';
import { useRouter } from 'next/navigation';

interface StartChatModalProps {
    isVisible: boolean;
    onClose: () => void;
}

const StartChatModal: React.FC<StartChatModalProps> = ({ isVisible, onClose }) => {
    const { t } = useTranslation();
    const { user } = useAuthStore();
    const router = useRouter();
    
    const [recipientEmail, setRecipientEmail] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isVisible) return null;

    const handleStartChat = async () => {
        if (!user) {
            alert(t('chat_error_login') || 'You must be logged in.');
            return;
        }
        if (user.email === recipientEmail.trim()) {
            alert(t('chat_error_self') || 'You cannot start a chat with yourself.');
            return;
        }

        setLoading(true);
        const { chatId, error } = await MessagesService.startChat(recipientEmail.trim());
        setLoading(false);

        if (error) {
            alert(error.message === 'User not found' 
                ? (t('chat_error_user_not_found') || 'No user found with this email.')
                : (t('chat_error_create_room') || 'Failed to create chat room.')
            );
            return;
        }

        if (chatId) {
            setRecipientEmail('');
            onClose();
            router.push(`/messages/${chatId}`);
        }
    };

    const content = (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
                <h2 className="text-xl font-bold text-[#012333] text-center mb-4">{t('chat_modal_title') || 'Start a New Chat'}</h2>
                
                <div className="mb-6">
                    <input
                        type="email"
                        className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-[#50FFA1] focus:border-[#50FFA1] outline-none text-black"
                        onChange={(e) => setRecipientEmail(e.target.value)}
                        value={recipientEmail}
                        placeholder={t('chat_placeholder_email') || "Enter recipient's email"}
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
                        onClick={handleStartChat}
                        disabled={loading || !recipientEmail.trim()}
                        className="flex-1 py-3 rounded-lg font-bold bg-[#50FFA1] text-[#012333] hover:bg-[#40ee90] transition disabled:opacity-50"
                    >
                        {loading ? '...' : t('action_start_chat') || 'Start Chat'}
                    </button>
                </div>
            </div>
        </div>
    );

    return typeof document !== 'undefined' ? createPortal(content, document.body) : null;
};

export default StartChatModal;