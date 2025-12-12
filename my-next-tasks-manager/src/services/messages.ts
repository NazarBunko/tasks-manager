import { useAuthStore } from "@/store/auth.store";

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

const getHeaders = () => {
  const token = useAuthStore.getState().accessToken;
  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return String(error);
};

export const MessagesService = {
  async fetchChats() {
    try {
      const res = await fetch("http://localhost:3001/chats", {
        method: "GET",
        headers: getHeaders(),
      });

      if (!res.ok) throw new Error("Failed to fetch chats");

      const data = await res.json();
      return { chats: data as Chat[], error: null };
    } catch (error: unknown) {
      return { chats: [], error: { message: getErrorMessage(error) } };
    }
  },

  async fetchMessages(chatId: number) {
    try {
      const res = await fetch(
        `http://localhost:3001/chats/${chatId}/messages`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      if (!res.ok) throw new Error("Failed to fetch messages");

      const data = await res.json();
      return { messages: data as Message[], error: null };
    } catch (error: unknown) {
      return { messages: [], error: { message: getErrorMessage(error) } };
    }
  },

  async startChat(recipientEmail: string) {
    try {
      const res = await fetch("http://localhost:3001/chats/start", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ email: recipientEmail }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Error starting chat");
      }

      const data = await res.json();
      return {
        chatId: data.chatId as number,
        username: data.username as string,
        error: null,
      };
    } catch (error: unknown) {
      return {
        chatId: null,
        username: null,
        error: { message: getErrorMessage(error) },
      };
    }
  },
};
