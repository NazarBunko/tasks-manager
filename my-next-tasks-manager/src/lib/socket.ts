import { io } from "socket.io-client";
import { useAuthStore } from "@/store/auth.store";

export const createSocketClient = () => {
  const token = useAuthStore.getState().accessToken;

  return io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001", {
    auth: {
      token,
    },
    transports: ["websocket"],
  });
};
