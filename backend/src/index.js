import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] }
})

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatgenie')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err))

io.use((socket, next) => {
  const token = socket.handshake.auth.token
  if (token) {
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) return next(new Error('Authentication error'))
      socket.user = user
      next()
    })
  } else {
    next()
  }
})

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('joinConversation', (conversationId) => {
    socket.join(conversationId)
  })

  socket.on('sendMessage', (data) => {
    io.to(data.conversationId).emit('newMessage', data)
  })

  socket.on('typing', (data) => {
    socket.to(data.conversationId).emit('userTyping', { userId: socket.id })
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
