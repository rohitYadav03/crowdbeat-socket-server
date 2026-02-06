import "dotenv/config"
import { Server } from "socket.io";

const io = new Server({
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("connected:", socket.id);

  socket.on("join-room", ({ roomCode, userId }) => {
    socket.join(roomCode);

    const count = io.sockets.adapter.rooms.get(roomCode)?.size || 0;
    io.to(roomCode).emit("user-count", count);
  });

  socket.on("playbackUpdated", (roomCode) => {
    io.to(roomCode).emit("fetchPlayback");
  });

  socket.on("queueUpdated", (roomCode) => {
    io.to(roomCode).emit("fetchQueue");
  });

  socket.on("disconnect", () => {
    console.log("disconnected:", socket.id);
  });
});

io.listen(process.env.PORT || 3000);
