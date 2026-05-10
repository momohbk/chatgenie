import { Router } from 'express'
import Message from '../models/Message.js'

const router = Router()

router.get('/:conversationId', async (req, res) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .populate('sender', 'name email')
      .sort('createdAt')
    res.json(messages)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const message = await Message.create(req.body)
    const populated = await message.populate('sender', 'name email')
    res.status(201).json(populated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

export default router
