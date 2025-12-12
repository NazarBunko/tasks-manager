"use client";

import React from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useChat } from "@/hooks/useChat";

export default function ChatScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const chatId = Number(params.id);
  const username =
    searchParams.get("username") || t("chat_default_username") || "Chat";

  const {
    user,
    messages,
    newMessage,
    setNewMessage,
    loading,
    messagesEndRef,
    handleSendMessage,
  } = useChat(chatId);

  if (!user) return null;

  return (
    <div className="flex flex-col h-screen bg-white">
      <div className="bg-[#012333] pt-6 pb-4 px-4 flex items-center shadow-md z-10 sticky top-0 shrink-0">
        <button
          onClick={() => router.back()}
          className="mr-4 text-white hover:text-[#50FFA1] transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white">{username}</h1>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-50 relative">
        <div className="p-4 space-y-4 min-h-full flex flex-col justify-end">
          {loading ? (
            <div className="flex justify-center py-10 h-full items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#012333]"></div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-center text-gray-400">
                {t("no_messages") || "No messages yet."}
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMyMessage = msg.sender_id === user.id;
              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    isMyMessage ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 shadow-sm ${
                      isMyMessage
                        ? "bg-[#50FFA1] text-[#012333] rounded-br-none"
                        : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap wrap-break-words">
                      {msg.content}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <span className="text-[10px] opacity-70">
                        {new Date(msg.created_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {isMyMessage && (
                        <span
                          className={`ml-1 ${
                            msg.is_read ? "text-[#012333]" : "text-gray-500"
                          }`}
                        >
                          {msg.is_read ? (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-4 h-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 6 7 17l-5-5" />
                              <path d="m22 10-7.5 7.5L13 16" />
                            </svg>
                          ) : (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-4 h-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <form
        onSubmit={handleSendMessage}
        className="bg-white p-4 border-t border-gray-200 flex items-center justify-center gap-2 w-full z-20 shrink-0"
      >
        <div className="flex w-full max-w-4xl items-center gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={t("send_message_placeholder") || "Send a message..."}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2.5 focus:ring-2 focus:ring-[#50FFA1] focus:border-transparent outline-none text-black bg-gray-50"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-3 bg-[#50FFA1] rounded-full text-[#012333] hover:bg-[#40ee90] disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm shrink-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 transform rotate-90"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
