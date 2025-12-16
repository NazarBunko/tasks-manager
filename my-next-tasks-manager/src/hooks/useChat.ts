import { useState, useEffect, useRef } from "react";
import { useAuthStore } from "@/store/auth.store";
import { MessagesService, Message } from "@/services/messages";
import { io, Socket } from "socket.io-client";

export const useChat = (chatId: number | string) => {
  const { user, accessToken, setUnreadCount, checkAuth } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const parsedChatId = Number(chatId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!parsedChatId || !user?.id || !accessToken) return;

    const fetchHistory = async () => {
      setLoading(true);
      const { messages: data, error } = await MessagesService.fetchMessages(
        parsedChatId
      );
      if (!error) {
        setMessages(data);
      }
      setLoading(false);
      setTimeout(() => messagesEndRef.current?.scrollIntoView(), 100);
    };

    fetchHistory();

    const newSocket = io(process.env.NEXT_PUBLIC_API_URL, {
      auth: {
        token: accessToken,
      },
      transports: ["websocket"],
    });

    socketRef.current = newSocket;

    newSocket.on("connect", () => {
      newSocket.emit("joinRoom", { chatId: parsedChatId });

      newSocket.emit("markRead", { chatId: parsedChatId });

      checkAuth();
    });

    newSocket.on("unreadCountUpdate", (count: number) => {
      setUnreadCount(count);
    });

    newSocket.on("newMessage", (message: Message) => {
      setMessages((prev) => {
        if (prev.some((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });

      if (message.sender_id !== user.id) {
        newSocket.emit("markRead", { chatId: parsedChatId });
      }
    });

    newSocket.on(
      "messagesRead",
      ({ readByUserId }: { readByUserId: string }) => {
        if (readByUserId !== user.id) {
          setMessages((prevMessages) =>
            prevMessages.map((msg) =>
              msg.sender_id === user.id ? { ...msg, is_read: true } : msg
            )
          );
        }
      }
    );

    return () => {
      newSocket.disconnect();
      socketRef.current = null;
    };
  }, [parsedChatId, user?.id, accessToken, setUnreadCount, checkAuth]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!user || !newMessage.trim() || !socketRef.current) return;

    const content = newMessage.trim();
    setNewMessage("");

    socketRef.current.emit("sendMessage", {
      chatId: parsedChatId,
      content,
    });
  };

  return {
    user,
    messages,
    newMessage,
    setNewMessage,
    loading,
    messagesEndRef,
    handleSendMessage,
  };
};
