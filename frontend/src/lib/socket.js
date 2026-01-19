import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5001";

let socket = null;

export const initializeSocket = (userId) => {
  if (socket) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    autoConnect: false,
  });

  socket.on("connect", () => {
    console.log("Socket connected:", socket.id);
    if (userId) {
      socket.emit("user-online", userId);
    }
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected");
  });

  socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error);
  });

  socket.connect();
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

export const sendMessage = (recipientId, message) => {
  if (socket) {
    socket.emit("send-message", {
      recipientId,
      message,
    });
  }
};

export const emitTypingStart = (recipientId, userId, userName) => {
  if (socket) {
    socket.emit("typing-start", {
      recipientId,
      userId,
      userName,
    });
  }
};

export const emitTypingStop = (recipientId, userId) => {
  if (socket) {
    socket.emit("typing-stop", {
      recipientId,
      userId,
    });
  }
};
