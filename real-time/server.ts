// server.ts
import { Server } from "socket.io"

const io = new Server(3001, {
  cors: { origin: "*" }
})

io.on("connection", (socket) => {
  socket.on("join", (conversationId) => {
    socket.join(conversationId)
  })

  socket.on("message", async (msg) => {
    // 1. 存数据库
    // 2. 广播
    io.to(msg.conversationId).emit("message", msg)
  })
})
