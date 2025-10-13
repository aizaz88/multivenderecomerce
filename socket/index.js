const socketIO = require("socket.io");
const http = require("http");
const express = require("express");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*", // change to your frontend URL in production
    methods: ["GET", "POST"],
  },
});

require("dotenv").config({ path: "./.env" });

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello world from socket server!");
});

// ================== USER MANAGEMENT ==================
let users = [];

const addUser = (userId, socketId) => {
  if (!users.some((user) => user.userId === userId)) {
    users.push({ userId, socketId });
  }
};

const removeUser = (socketId) => {
  users = users.filter((user) => user.socketId !== socketId);
};

const getUser = (userId) => {
  return users.find((user) => user.userId === userId);
};

// ================== SOCKET EVENTS ==================
io.on("connection", (socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  // Register user
  socket.on("addUser", (userId) => {
    addUser(userId, socket.id);
    io.emit("getUsers", users);
  });

  // Send + receive messages
  socket.on(
    "sendMessage",
    ({ senderId, receiverId, text, images, conversationId }) => {
      const message = {
        senderId,
        receiverId,
        text,
        images,
        conversationId,
        seen: false,
        createdAt: new Date(),
      };

      const receiver = getUser(receiverId);
      const sender = getUser(senderId);

      // Send to receiver if online
      if (receiver) {
        io.to(receiver.socketId).emit("getMessage", message);
      }

      // Also emit back to sender so they see their own message instantly
      if (sender) {
        io.to(sender.socketId).emit("getMessage", message);
      }
    }
  );

  // Update "last message" in conversation list
  socket.on("updateLastMessage", ({ lastMessage, lastMessagesId }) => {
    io.emit("getLastMessage", { lastMessage, lastMessagesId });
  });

  // Mark messages as seen
  socket.on(
    "messageSeen",
    ({ senderId, receiverId, messageId, conversationId }) => {
      const sender = getUser(senderId);
      if (sender) {
        io.to(sender.socketId).emit("messageSeen", {
          senderId,
          receiverId,
          messageId,
          conversationId,
        });
      }
    }
  );

  // Disconnect user
  socket.on("disconnect", () => {
    console.log(`❌ User disconnected: ${socket.id}`);
    removeUser(socket.id);
    io.emit("getUsers", users);
  });
});

// ================== START SERVER ==================
server.listen(process.env.PORT || 4000, () => {
  console.log(`🚀 Socket server running on port ${process.env.PORT || 4000}`);
});
