const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// In-memory room storage
const rooms = new Map();
// Room structure:
// {
//   id: string,
//   code: string,
//   users: Map<socketId, { id, username, socketId }>,
//   videoState: { videoUrl, isPlaying, currentTime, lastUpdated },
//   createdAt: Date
// }

function createRoom(code) {
  return {
    id: Math.random().toString(36).slice(2, 11),
    code,
    users: new Map(),
    videoState: {
      videoUrl: "",
      isPlaying: false,
      currentTime: 0,
      lastUpdated: Date.now(),
    },
    createdAt: new Date(),
  };
}

function getRoomInfo(room) {
  return {
    id: room.id,
    code: room.code,
    users: Array.from(room.users.values()),
    videoState: room.videoState,
  };
}

// REST: Create room
app.post("/api/rooms/create", (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "Username required" });

  let code;
  do {
    code = Math.random().toString(36).substring(2, 8).toUpperCase();
  } while (rooms.has(code));

  const room = createRoom(code);
  rooms.set(code, room);

  res.json({ roomCode: code, roomId: room.id });
});

// REST: Check room exists
app.get("/api/rooms/:code", (req, res) => {
  const code = req.params.code.toUpperCase();
  const room = rooms.get(code);
  if (!room) return res.status(404).json({ error: "Room not found" });
  res.json({ exists: true, userCount: room.users.size });
});

// Health check
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Socket.io Events
io.on("connection", (socket) => {
  console.log(`[+] Socket connected: ${socket.id}`);
  let currentRoom = null;
  let currentUser = null;

  // JOIN ROOM
  socket.on("join-room", ({ roomCode, username }, callback) => {
    const code = roomCode.toUpperCase();
    let room = rooms.get(code);

    if (!room) {
      room = createRoom(code);
      rooms.set(code, room);
    }

    if (room.users.size >= 2) {
      return callback({ error: "Room is full (max 2 users)" });
    }

    currentRoom = code;
    currentUser = {
      id: socket.id,
      username,
      socketId: socket.id,
    };

    room.users.set(socket.id, currentUser);
    socket.join(code);

    // Notify others in room
    io.to(code).emit("user-joined", {
      user: currentUser,
      users: Array.from(room.users.values()),
    });

    callback({ success: true, roomInfo: getRoomInfo(room) });
  });

  // VIDEO SYNC: Play/Pause
  socket.on("video-play", ({ currentTime }) => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    if (!room) return;

    room.videoState.isPlaying = true;
    room.videoState.currentTime = currentTime;
    room.videoState.lastUpdated = Date.now();

    socket.to(currentRoom).emit("video-play", { currentTime });
  });

  socket.on("video-pause", ({ currentTime }) => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    if (!room) return;

    room.videoState.isPlaying = false;
    room.videoState.currentTime = currentTime;
    room.videoState.lastUpdated = Date.now();

    socket.to(currentRoom).emit("video-pause", { currentTime });
  });

  // VIDEO SYNC: Seek
  socket.on("video-seek", ({ currentTime }) => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    if (!room) return;

    room.videoState.currentTime = currentTime;
    room.videoState.lastUpdated = Date.now();

    socket.to(currentRoom).emit("video-seek", { currentTime });
  });

  // VIDEO SYNC: Load new video
  socket.on("video-load", ({ videoUrl }) => {
    if (!currentRoom) return;
    const room = rooms.get(currentRoom);
    if (!room) return;

    room.videoState.videoUrl = videoUrl;
    room.videoState.isPlaying = false;
    room.videoState.currentTime = 0;
    room.videoState.lastUpdated = Date.now();

    socket.to(currentRoom).emit("video-load", { videoUrl });
  });

  // HEART REACTIONS
  socket.on("send-heart", ({ x, y }) => {
    if (!currentRoom) return;
    socket.to(currentRoom).emit("receive-heart", {
      from: currentUser.username,
      x,
      y,
      timestamp: Date.now(),
    });
  });

  // WEBRTC SIGNALING: Offer
  socket.on("webrtc-offer", ({ offer }) => {
    if (!currentRoom) return;
    socket.to(currentRoom).emit("webrtc-offer", { offer, from: socket.id });
  });

  // WEBRTC SIGNALING: Answer
  socket.on("webrtc-answer", ({ answer }) => {
    if (!currentRoom) return;
    socket.to(currentRoom).emit("webrtc-answer", { answer, from: socket.id });
  });

  // WEBRTC SIGNALING: ICE Candidate
  socket.on("ice-candidate", ({ candidate }) => {
    if (!currentRoom) return;
    socket.to(currentRoom).emit("ice-candidate", { candidate, from: socket.id });
  });

  // SCREENSHOT: Save memory
  socket.on("save-screenshot", ({ image, timestamp }) => {
    if (!currentRoom) return;
    socket.to(currentRoom).emit("new-screenshot", {
      from: currentUser.username,
      image,
      timestamp,
    });
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    if (currentRoom && currentUser) {
      const room = rooms.get(currentRoom);
      if (room) {
        room.users.delete(socket.id);
        io.to(currentRoom).emit("user-left", {
          user: currentUser,
          users: Array.from(room.users.values()),
        });

        // Delete room if empty
        if (room.users.size === 0) {
          rooms.delete(currentRoom);
          console.log(`[Room Deleted] ${currentRoom}`);
        }
      }
    }
    console.log(`[-] Socket disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
