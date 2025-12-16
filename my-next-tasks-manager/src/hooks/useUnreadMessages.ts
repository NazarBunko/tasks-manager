import { useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import { io } from "socket.io-client";

export const useUnreadMessages = () => {
  const { user, accessToken, setUnreadCount } = useAuthStore();

  useEffect(() => {
    if (!user?.id || !accessToken) return;

    const fetchInitialCount = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chats/unread`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setUnreadCount(data.count);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchInitialCount();

    const socket = io(process.env.NEXT_PUBLIC_API_URL, {
      auth: {
        token: accessToken,
      },
      transports: ["websocket"],
    });

    socket.on("unreadCountUpdate", (count: number) => {
      setUnreadCount(count);
    });

    return () => {
      socket.disconnect();
    };
  }, [user?.id, accessToken, setUnreadCount]);

  return { unreadCount: user?.unread_messages_count || 0 };
};
