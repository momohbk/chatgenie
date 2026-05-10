import mongoose from 'mongoose'

const conversationSchema = new mongoose.Schema({
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  lastMessage: {
    content: String,
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: Date
  },
  status: {
    type: String,
    enum: ['active', 'resolved'],
    default: 'active'
  }
}, { timestamps: true })

export default mongoose.model('Conversation', conversationSchema)
