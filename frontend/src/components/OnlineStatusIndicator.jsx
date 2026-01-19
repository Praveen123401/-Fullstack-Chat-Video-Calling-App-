import { useState, useEffect } from "react";
import { Users, Clock, MessageCircle } from "lucide-react";
import { initializeSocket, getSocket } from "../lib/socket";
import useAuthUser from "../hooks/useAuthUser";

const OnlineStatusIndicator = ({ userId }) => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { authUser } = useAuthUser();

  useEffect(() => {
    if (authUser) {
      const socket = initializeSocket(authUser._id);

      socket.on("users-online", (users) => {
        setOnlineUsers(users);
      });
    }
  }, [authUser]);

  const isOnline = onlineUsers.includes(userId);

  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-3 h-3 rounded-full ${
          isOnline ? "bg-green-500" : "bg-gray-400"
        }`}
      />
      <span className="text-sm text-gray-600">
        {isOnline ? "Online" : "Offline"}
      </span>
    </div>
  );
};

export default OnlineStatusIndicator;
