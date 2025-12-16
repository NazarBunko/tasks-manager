"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/auth.store';
import { MessagesService, Chat } from '@/services/messages';
import StartChatModal from '@/components/modals/StartChatModal';

export default function MessagesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuthStore();

  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const fetchChats = useCallback(async () => {
    if (!user) {
        setLoading(false);
        return;
    }
    
    setLoading(true);
    const { chats: fetchedChats, error } = await MessagesService.fetchChats();
    
    if (error) {
        console.error(error.message);
    } else {
        setChats(fetchedChats);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    const loadChats = async () => {
      await fetchChats();
    };
    
    loadChats();
  }, [fetchChats]);
  

  const closeModal = () => {
    setIsModalVisible(false);
    fetchChats();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#012333]"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white p-4">
        <p className="text-gray-500 text-lg">{t('log_in_to_view_messages') || "Log in to view messages."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-[#012333] pt-8 pb-4 px-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold text-white">{t('messages') || "Messages"}</h1>
        <button 
            onClick={() => setIsModalVisible(true)}
            className="p-2 bg-[#50FFA1] rounded-full hover:bg-[#40ee90] transition"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#012333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">{t('no_chats_start_conversation') || "No chats found."}</p>
            </div>
        ) : (
            <ul className="divide-y divide-gray-100">
                {chats.map((chat) => (
                    <li 
                        key={chat.id} 
                        onClick={() => router.push(`/messages/${chat.id}?username=${encodeURIComponent(chat.other_username)}`)}
                        className="p-4 hover:bg-gray-50 cursor-pointer flex justify-between items-center transition"
                    >
                        <div>
                            <p className="font-semibold text-lg text-[#012333]">{chat.other_username}</p>
                        </div>
                        <span className="text-sm text-gray-400">
                            {new Date(chat.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </li>
                ))}
            </ul>
        )}
      </div>

      <StartChatModal 
        isVisible={isModalVisible} 
        onClose={closeModal} 
      />
    </div>
  );
}