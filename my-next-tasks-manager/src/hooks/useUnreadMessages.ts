import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import { io } from "socket.io-client";

export const useUnreadMessages = () => {
  const { user, accessToken } = useAuthStore();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user?.id || !accessToken) {
      const setAsyncUnreadCount = async () => {
        setUnreadCount(0);
      }

      setAsyncUnreadCount();
      return;
    }

    const fetchInitialCount = async () => {
      try {
        const res = await fetch("http://localhost:3001/chats/unread", {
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

    const socket = io("http://localhost:3001");

    socket.on("connect", () => {
      socket.emit("joinApp", { userId: user.id });
    });

    socket.on("unreadCountUpdate", (count: number) => {
      setUnreadCount(count);
    });

    return () => {
      socket.disconnect();
    };
  }, [user?.id, accessToken]);

  return { unreadCount };
};
