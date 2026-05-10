import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Ticket, LayoutDashboard, Search, Plus, LogOut } from 'lucide-react'

const conversations = [
  { id: 1, name: 'John Doe', lastMessage: 'Thanks for your help!', unread: 2, online: true, time: '2m' },
  { id: 2, name: 'Jane Smith', lastMessage: 'When will my order arrive?', unread: 0, online: false, time: '15m' },
  { id: 3, name: 'Bob Wilson', lastMessage: 'I have a payment issue', unread: 1, online: true, time: '1h' },
  { id: 4, name: 'Alice Brown', lastMessage: 'The new feature works great', unread: 0, online: false, time: '3h' },
]

export default function ChatSidebar() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 mb-3">ChatGenie</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        </div>
      </div>
      <div className="flex border-b border-gray-200">
        <button onClick={() => navigate('/chat')} className="flex-1 flex items-center justify-center gap-1 py-3 text-sm font-medium text-primary-500 border-b-2 border-primary-500"><MessageSquare className="w-4 h-4" />Chat</button>
        <button onClick={() => navigate('/tickets')} className="flex-1 flex items-center justify-center gap-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700"><Ticket className="w-4 h-4" />Tickets</button>
        <button onClick={() => navigate('/dashboard')} className="flex-1 flex items-center justify-center gap-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700"><LayoutDashboard className="w-4 h-4" />Dashboard</button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {conversations.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map(c => (
          <button key={c.id} onClick={() => navigate(`/chat/${c.id}`)} className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 border-b border-gray-100 text-left">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold text-sm">{c.name.split(' ').map(n => n[0]).join('')}</div>
              {c.online && <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>
                <span className="text-xs text-gray-400">{c.time}</span>
              </div>
              <p className="text-xs text-gray-500 truncate">{c.lastMessage}</p>
            </div>
            {c.unread > 0 && <span className="flex-shrink-0 w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">{c.unread}</span>}
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <button className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"><Plus className="w-5 h-5" /></button>
        <button className="p-2 text-gray-400 hover:text-gray-600"><LogOut className="w-5 h-5" /></button>
      </div>
    </div>
  )
}
