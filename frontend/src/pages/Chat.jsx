import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Send, Paperclip } from 'lucide-react'
import ChatSidebar from '../components/ChatSidebar'
import ChatMessage from '../components/ChatMessage'
import { useSocket } from '../context/SocketContext'

const mockMessages = [
  { id: 1, sender: 'user', content: 'Hi, I need help with my order', timestamp: '10:30 AM' },
  { id: 2, sender: 'agent', content: 'Hello! I\'d be happy to help. Can you provide your order number?', timestamp: '10:31 AM' },
  { id: 3, sender: 'user', content: 'Sure, it\'s ORD-2024-789', timestamp: '10:32 AM' },
]

export default function Chat() {
  const { conversationId } = useParams()
  const [messages, setMessages] = useState(mockMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)
  const socket = useSocket()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const newMsg = { id: Date.now(), sender: 'agent', content: input, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setMessages([...messages, newMsg])
    setInput('')
    if (socket) socket.emit('sendMessage', { conversationId, content: input })
  }

  return (
    <div className="flex h-screen w-full">
      <ChatSidebar />
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h2 className="font-semibold text-gray-900">Support Chat</h2>
          {typing && <p className="text-sm text-gray-500">Agent is typing...</p>}
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(m => <ChatMessage key={m.id} message={m} />)}
          <div ref={bottomRef} />
        </div>
        <form onSubmit={sendMessage} className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <button type="button" className="p-2 text-gray-400 hover:text-gray-600"><Paperclip className="w-5 h-5" /></button>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
            <button type="submit" className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"><Send className="w-5 h-5" /></button>
          </div>
        </form>
      </div>
    </div>
  )
}
