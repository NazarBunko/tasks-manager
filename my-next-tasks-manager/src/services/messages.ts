import { apiClient } from "@/lib/api-client";

export interface Chat {
  id: number;
  user_one_id: string;
  user_two_id: string;
  last_message_at: string;
  other_username: string;
}

export interface Message {
  id: number;
  chat_id: number;
  sender_id: string;
  content: string;
  created_at: string;
  is_read: boolean;
}

export const MessagesService = {
  async fetchChats() {
    try {
      const { data } = await apiClient.get<Chat[]>("/chats");
      return { chats: data, error: null };
    } catch (error) {
      return { chats: [], error: { message: error } };
    }
  },

  async fetchMessages(chatId: number) {
    try {
      const { data } = await apiClient.get<Message[]>(
        `/chats/${chatId}/messages`
      );
      return { messages: data, error: null };
    } catch (error) {
      return { messages: [], error: { message: error } };
    }
  },

  async startChat(recipientEmail: string) {
    try {
      const { data } = await apiClient.post("/chats/start", {
        email: recipientEmail,
      });

      return {
        chatId: data.chatId as number,
        username: data.username as string,
        error: null,
      };
    } catch (error) {
      return {
        chatId: null,
        username: null,
        error: { message: error },
      };
    }
  },
};